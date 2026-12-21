import { isLocale, type Locale, localizedPath, locales } from "#/i18n/locales";

const CONTENT_FOLDER = "content/docs/";

/** `…/content/docs/en/guides/refunds.mdx` is the `guides/refunds` page of `en`. */
export function pageSlugOf(path: string): { locale: Locale; slug: string } {
	const start = path.indexOf(CONTENT_FOLDER);
	const relative = path
		.slice(start === -1 ? 0 : start + CONTENT_FOLDER.length)
		.replace(/\.mdx$/u, "");
	const [locale = "", ...rest] = relative.split("/");
	if (!isLocale(locale)) {
		throw new Error(
			`${path} is not under a locale folder (${locales.join(", ")})`,
		);
	}
	return { locale, slug: rest.join("/") };
}

/** Where a page is served: `index` is its folder's URL, behind its locale's prefix. */
export function pageHref(locale: Locale, slug: string): string {
	const path = slug.replace(/(^|\/)index$/u, "");
	return localizedPath(locale, path === "" ? "/" : `/${path}`);
}
