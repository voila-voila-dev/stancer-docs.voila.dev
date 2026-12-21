import { createContext, type ReactNode, useContext } from "react";

import { type Locale, rootLocale } from "#/i18n/locales";

const LocaleContext = createContext<Locale>(rootLocale);

/** The language the page is written in, for the site's own components inside MDX. */
export function LocaleProvider({
	locale,
	children,
}: {
	locale: Locale;
	children: ReactNode;
}) {
	return <LocaleContext.Provider value={locale}>{children}</LocaleContext.Provider>;
}

export function useLocale(): Locale {
	return useContext(LocaleContext);
}
