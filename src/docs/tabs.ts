import {
	apiNavigationGroups,
	type NavTab,
	resolveNavigation,
} from "@voila.dev/platform/docs";

import { docsNavigation } from "#content/docs/navigation";
import { apiReference } from "#/docs/api-reference";
import { docPages } from "#/docs/pages";
import { API_REFERENCE_ROOT } from "#/docs/roots";
import { apiReferenceLocale, byLocale } from "#/i18n/locales";
import { siteMessages } from "#/i18n/messages";

/** The API tab every locale's sidebar shows: the same English pages. */
const apiGroups = apiNavigationGroups(apiReference, {
	title: siteMessages[apiReferenceLocale].api.overviewTitle,
	href: API_REFERENCE_ROOT,
	icon: "code",
});

/** Each locale's sidebar, its slugs resolved to pages and the API tab to the reference. */
export const docsTabs: Readonly<Record<"fr" | "en", ReadonlyArray<NavTab>>> =
	byLocale((locale) =>
		resolveNavigation(docsNavigation[locale], docPages[locale], apiGroups),
	);
