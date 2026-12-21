/** The languages the guides are written in. French is served at the root. */
export const locales = ["fr", "en"] as const;

export type Locale = (typeof locales)[number];

export const rootLocale: Locale = "fr";

/** The language of the API reference, generated from an English specification. */
export const apiReferenceLocale: Locale = "en";

/** BCP 47 tags for `<html lang>` and hreflang. */
export const languageTags: Readonly<Record<Locale, string>> = {
	fr: "fr-FR",
	en: "en",
};

export function isLocale(value: string): value is Locale {
	return locales.some((locale) => locale === value);
}

/** One value per locale, computed once. */
export function byLocale<T>(make: (locale: Locale) => T): Record<Locale, T> {
	return { fr: make("fr"), en: make("en") };
}

function prefixOf(locale: Locale): string {
	return locale === rootLocale ? "" : `/${locale}`;
}

/** A site path in a locale: `/quickstart` in French, `/en/quickstart` in English. */
export function localizedPath(locale: Locale, path: string): string {
	const prefixed = `${prefixOf(locale)}${path === "/" ? "" : path}`;
	return prefixed === "" ? "/" : prefixed;
}

/** The locale a path is in, read from its first segment. */
export function localeOfPath(pathname: string): Locale {
	const [, first = ""] = pathname.split("/");
	return isLocale(first) && first !== rootLocale ? first : rootLocale;
}
