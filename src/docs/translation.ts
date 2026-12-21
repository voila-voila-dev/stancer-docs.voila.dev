import { docPageAtPath, docPages } from "#/docs/pages";
import { type Locale, localizedPath, locales } from "#/i18n/locales";

/** The locale a reader of this one switches to. */
export function otherLocaleOf(locale: Locale): Locale {
	return locales.find((candidate) => candidate !== locale) ?? locale;
}

/** The same page in another locale, or that locale's home when the page is not translated. */
export function translationHref(pathname: string, target: Locale): string {
	const page = docPageAtPath(pathname);
	const translation = page ? docPages[target].get(page.slug) : undefined;
	return translation?.href ?? localizedPath(target, "/");
}
