import type { DocHeading } from "@voila.dev/platform/docs";
import { type ComponentType, type LazyExoticComponent, lazy } from "react";

import { type DocFrontmatter, readFrontmatter } from "#/docs/frontmatter";
import { pageHref, pageSlugOf } from "#/docs/page-address";
import { byLocale, type Locale } from "#/i18n/locales";

export type DocContent = ComponentType<{
	components?: Record<string, ComponentType<never>>;
}>;

/** A page compiled with `?meta`: its frontmatter and outline, without its body. */
interface DocMeta {
	frontmatter: unknown;
	headings: ReadonlyArray<DocHeading>;
}

export interface DocPage extends DocFrontmatter {
	locale: Locale;
	slug: string;
	/** Where the page is served, its locale's prefix included. */
	href: string;
	headings: ReadonlyArray<DocHeading>;
	Content: LazyExoticComponent<DocContent>;
	/** Loads the body, so the next render of `Content` does not suspend. */
	preloadContent: () => Promise<void>;
	/** The file, from the repository root: the "copy page" action loads it. */
	file: string;
}

const metas = import.meta.glob<DocMeta>("../../content/docs/**/*.mdx", {
	query: "?meta",
	eager: true,
});

const contents = import.meta.glob<DocContent>("../../content/docs/**/*.mdx", {
	import: "default",
});

const rawSources = import.meta.glob<string>("../../content/docs/**/*.mdx", {
	query: "?raw",
	import: "default",
});

/** A thenable React.lazy reads in the same tick, so a preloaded body renders without suspending. */
function settled<T>(value: T): Promise<T> {
	return {
		// biome-ignore lint/suspicious/noThenProperty: React.lazy only calls then
		then: (resolve: (value: T) => void) => resolve(value),
	} as unknown as Promise<T>;
}

function lazyContent(load: () => Promise<DocContent>) {
	let loaded: { default: DocContent } | undefined;
	async function preloadContent() {
		loaded = { default: await load() };
	}
	const Content = lazy(() =>
		loaded ? settled(loaded) : load().then((content) => ({ default: content })),
	);
	return { Content, preloadContent };
}

function docPageOf([path, module]: [string, DocMeta]): DocPage {
	const { locale, slug } = pageSlugOf(path);
	const load = contents[path];
	if (!load) {
		throw new Error(`${path} has no compiled body`);
	}
	const file = `content/docs/${locale}/${slug}.mdx`;
	return {
		...readFrontmatter(module.frontmatter, file),
		locale,
		slug,
		href: pageHref(locale, slug),
		headings: module.headings,
		...lazyContent(load),
		file,
	};
}

const allPages = Object.entries(metas).map(docPageOf);

/** Each locale's pages by slug. Two locales holding the same slug hold translations of one page. */
export const docPages: Readonly<
	Record<Locale, ReadonlyMap<string, DocPage>>
> = byLocale(
	(locale) =>
		new Map(
			allPages
				.filter((page) => page.locale === locale)
				.map((page) => [page.slug, page]),
		),
);

/** The page served at a path, in any locale. */
export function docPageAtPath(pathname: string): DocPage | undefined {
	const href = pathname.replace(/(.)\/+$/u, "$1");
	return allPages.find((page) => page.href === href);
}

/** The page a locale serves for a splat: `guides/refunds`, or `""` for its home. */
export function docPageAt(locale: Locale, splat: string): DocPage | undefined {
	const slug = splat.replace(/\/+$/u, "");
	const pages = docPages[locale];
	return pages.get(slug === "" ? "index" : slug) ?? pages.get(`${slug}/index`);
}

export async function preloadDocContentAt(pathname: string): Promise<void> {
	await docPageAtPath(pathname)?.preloadContent();
}

/** The page's MDX source, loaded on demand: only the "copy page" action reads it. */
export function loadDocSource(page: DocPage): Promise<string> {
	const load = rawSources[`../../${page.file}`];
	return load
		? load()
		: Promise.reject(new Error(`No docs page ${page.file}`));
}
