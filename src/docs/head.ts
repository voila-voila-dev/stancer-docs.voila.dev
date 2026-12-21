import { apiReference } from "#/docs/api-reference";
import { apiOperationAt } from "@voila.dev/platform/docs";
import { docPageAt, docPages } from "#/docs/pages";
import { API_REFERENCE_ROOT } from "#/docs/roots";
import { apiReferenceLocale, type Locale, locales } from "#/i18n/locales";
import { siteMessages } from "#/i18n/messages";
import { pageTitle, type SeoOptions } from "#/site/seo";

/**
 * What a route's loader hands its `head()` and component. The routes import
 * this module lazily, so the pages and the specification stay out of the
 * chunk every page loads.
 */

/** The same slug in every locale that has it: translations of one page. */
function alternatesOf(slug: string) {
	return locales.flatMap((locale) => {
		const page = docPages[locale].get(slug);
		return page ? [{ locale, path: page.href }] : [];
	});
}

export function docPageData(locale: Locale, splat: string) {
	const page = docPageAt(locale, splat);
	if (!page) {
		return;
	}
	const home = page.slug === "index";
	const seo: SeoOptions = {
		path: page.href,
		title: home
			? pageTitle(siteMessages[locale].homeTitle, locale)
			: pageTitle(page.title, locale),
		description: page.description,
		locale,
		alternates: alternatesOf(page.slug),
	};
	return { locale, slug: page.slug, seo };
}

export function apiOverviewData() {
	const messages = siteMessages[apiReferenceLocale];
	const seo: SeoOptions = {
		path: API_REFERENCE_ROOT,
		title: pageTitle(`${apiReference.title} ${apiReference.version}`, apiReferenceLocale),
		description: messages.api.overviewLead,
		locale: apiReferenceLocale,
	};
	return { seo };
}

export function apiOperationData(tagSlug: string, operationSlug: string) {
	const operation = apiOperationAt(apiReference, tagSlug, operationSlug);
	if (!operation) {
		return;
	}
	const seo: SeoOptions = {
		path: operation.href,
		title: pageTitle(`${operation.summary} · ${apiReference.title}`, apiReferenceLocale),
		description:
			operation.description ??
			`${operation.method.toUpperCase()} ${operation.path}: ${operation.summary}, ${apiReference.title} ${apiReference.version}.`,
		locale: apiReferenceLocale,
	};
	return { seo };
}
