import { describe, expect, test } from "bun:test";
import path from "node:path";

import GithubSlugger from "github-slugger";

import { apiReference } from "#/docs/api-reference";
import { readFrontmatter } from "#/docs/frontmatter";
import { pageHref } from "#/docs/page-address";
import { API_REFERENCE_ROOT } from "#/docs/roots";
import { locales } from "#/i18n/locales";
import { docsNavigation } from "#content/docs/navigation";

const CONTENT_DIRECTORY = path.join(import.meta.dir, "../content/docs");

interface ContentPage {
	locale: (typeof locales)[number];
	slug: string;
	file: string;
	frontmatter: unknown;
	body: string;
}

async function contentPages(): Promise<ReadonlyArray<ContentPage>> {
	const pages: ContentPage[] = [];
	for (const locale of locales) {
		const glob = new Bun.Glob("**/*.mdx");
		for await (const relative of glob.scan(path.join(CONTENT_DIRECTORY, locale))) {
			const file = path.join(CONTENT_DIRECTORY, locale, relative);
			const text = await Bun.file(file).text();
			const [, yaml = "", body = ""] = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/u.exec(text) ?? [];
			pages.push({
				locale,
				slug: relative.replace(/\.mdx$/u, ""),
				file: `${locale}/${relative}`,
				frontmatter: Bun.YAML.parse(yaml),
				body,
			});
		}
	}
	return pages;
}

function navigationSlugs(locale: (typeof locales)[number]): ReadonlyArray<string> {
	return docsNavigation[locale].flatMap((tab) =>
		"groups" in tab ? tab.groups.flatMap((group) => [...group.pages]) : [],
	);
}

/** The body without its code fences, whose comments and URLs are neither headings nor links. */
function proseOf(body: string): string {
	return body.replace(/^```[\s\S]*?^```$/gmu, "");
}

/** The ids of every `<Term>`: a status or a code other pages link to. */
function termIds(body: string): ReadonlyArray<string> {
	return [...body.matchAll(/<Term id="([^"]+)"/gu)].map(([, id = ""]) => id);
}

/** The ids rehype-slug gives the headings of a page, and those of its terms. */
function anchorsOf(body: string): ReadonlySet<string> {
	const slugger = new GithubSlugger();
	const headings = [...proseOf(body).matchAll(/^#{2,6} (.+)$/gmu)].map(([, text = ""]) =>
		slugger.slug(text.replace(/[`*]/gu, "").trim()),
	);
	return new Set([...headings, ...termIds(body)]);
}

/** Every link of a page to the site itself: Markdown, a card's `href="…"`, a prop's `href: "…"`. */
function internalLinks(body: string): ReadonlyArray<string> {
	return [...proseOf(body).matchAll(/(?:\]\(|href="|href: ")([/#][^)"\s]*)/gu)].map(
		([, href = ""]) => href,
	);
}

const pages = await contentPages();

describe("content", () => {
	test("every page has a valid frontmatter", () => {
		for (const page of pages) {
			expect(() => readFrontmatter(page.frontmatter, page.file)).not.toThrow();
		}
	});

	for (const locale of locales) {
		test(`the ${locale} navigation lists every page once, and only existing pages`, () => {
			const listed = navigationSlugs(locale);
			const files = pages.filter((page) => page.locale === locale).map((page) => page.slug);
			expect(new Set(listed).size).toBe(listed.length);
			expect([...listed].sort()).toEqual([...files].sort());
		});
	}

	test("every page exists in both languages", () => {
		const [first, ...others] = locales.map((locale) =>
			pages
				.filter((page) => page.locale === locale)
				.map((page) => page.slug)
				.sort(),
		);
		for (const other of others) {
			expect(other).toEqual(first ?? []);
		}
	});

	test("a term's id is unique in its page, and the same in both languages", () => {
		for (const page of pages) {
			const ids = termIds(page.body);
			expect(new Set(ids).size).toBe(ids.length);
			const translations = pages.filter((other) => other.slug === page.slug);
			for (const translation of translations) {
				expect(termIds(translation.body)).toEqual([...ids]);
			}
		}
	});

	test("every internal link reaches a page, an API operation and an existing anchor", () => {
		const anchorsByHref = new Map<string, ReadonlySet<string>>([
			...pages.map((page) => [pageHref(page.locale, page.slug), anchorsOf(page.body)] as const),
			[API_REFERENCE_ROOT, new Set<string>()],
			...apiReference.operations.map(({ href }) => [href, new Set<string>()] as const),
		]);
		const dead = pages.flatMap((page) =>
			internalLinks(page.body)
				.filter((link) => {
					const [path = "", anchor] = link.split("#");
					const target = path === "" ? pageHref(page.locale, page.slug) : path.replace(/(.)\/$/u, "$1");
					const anchors = anchorsByHref.get(target);
					return !anchors || (anchor !== undefined && !anchors.has(decodeURIComponent(anchor)));
				})
				.map((link) => `${page.file} → ${link}`),
		);
		expect(dead).toEqual([]);
	});

	test("an English page never links to a French page", () => {
		const frenchSlugs = pages.filter((page) => page.locale === "fr").map((page) => `/${page.slug}`);
		const leaks = pages
			.filter((page) => page.locale === "en")
			.flatMap((page) =>
				[...page.body.matchAll(/(?:\]\(|href=")(\/[^)"\s#]*)/gu)]
					.map((match) => match[1] ?? "")
					.filter((href) => frenchSlugs.includes(href))
					.map((href) => `${page.file} → ${href}`),
			);
		expect(leaks).toEqual([]);
	});
});
