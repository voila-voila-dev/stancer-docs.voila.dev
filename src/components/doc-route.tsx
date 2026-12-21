import { notFound } from "@tanstack/react-router";

import { DocsArticle } from "#/components/docs-article";
import { HomeArticle } from "#/components/home-article";
import { docPageAt, docPages } from "#/docs/pages";
import type { Locale } from "#/i18n/locales";

/** A guide route's loader: the page's SEO, after its body has loaded so it renders at once. */
export async function loadDocPage(locale: Locale, splat: string) {
	const [{ docPageData }] = await Promise.all([
		import("#/docs/head"),
		docPageAt(locale, splat)?.preloadContent(),
	]);
	const data = docPageData(locale, splat);
	if (!data) {
		throw notFound();
	}
	return data;
}

/** A guide route's component, from what its loader found. */
export function DocPageView({ locale, slug }: { locale: Locale; slug: string }) {
	const page = docPages[locale].get(slug);
	if (!page) {
		return null;
	}
	return page.layout === "home" ? <HomeArticle page={page} /> : <DocsArticle page={page} />;
}
