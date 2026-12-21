import { useRouterState } from "@tanstack/react-router";
import { locate } from "@voila.dev/platform/docs";
import type { DocsNavigationState } from "@voila.dev/ui-platform/docs";

import { isApiReferencePath } from "#/docs/roots";
import { docsTabs } from "#/docs/tabs";
import { apiReferenceLocale, type Locale, localeOfPath } from "#/i18n/locales";

/** The locale a path is written in: the API reference is English wherever it is reached from. */
export function pageLocaleOf(pathname: string): Locale {
	return isApiReferencePath(pathname) ? apiReferenceLocale : localeOfPath(pathname);
}

/** Where the reader is, read from the URL: the page's locale and its place in the sidebar. */
export function useDocsNavigation(): DocsNavigationState & { locale: Locale } {
	const pathname = useRouterState({
		select: (state) => state.location.pathname.replace(/(.)\/+$/u, "$1"),
	});
	const locale = pageLocaleOf(pathname);
	const tabs = docsTabs[locale];
	const location = locate(tabs, pathname);
	return {
		locale,
		pathname,
		tabs,
		activeTab: location?.tab ?? tabs[0],
		location,
	};
}
