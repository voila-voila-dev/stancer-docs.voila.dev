import { describe, expect, test } from "bun:test";
import path from "node:path";

import { readFrontmatter } from "#/docs/frontmatter";
import { localizedPath, locales } from "#/i18n/locales";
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

	test("every internal link names a page of its own language or the API reference", () => {
		const hrefs = new Set(
			pages.map((page) => localizedPath(page.locale, page.slug === "index" ? "/" : `/${page.slug}`)),
		);
		const dead: string[] = [];
		for (const page of pages) {
			for (const [, href = ""] of page.body.matchAll(/\]\((\/[^)\s#]*)/gu)) {
				if (!href.startsWith("/api/") && href !== "/api" && !hrefs.has(href.replace(/(.)\/$/u, "$1"))) {
					dead.push(`${page.file} → ${href}`);
				}
			}
			for (const [, href = ""] of page.body.matchAll(/href="(\/[^"#]*)"/gu)) {
				if (!href.startsWith("/api") && !hrefs.has(href.replace(/(.)\/$/u, "$1"))) {
					dead.push(`${page.file} → ${href}`);
				}
			}
		}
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
