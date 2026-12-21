import {
	groupTrail,
	locate,
	navigationSuggestions,
	operationSearchEntry,
	pageSearchEntries,
	type SearchEntry,
	type SynonymGroups,
} from "@voila.dev/platform/docs";

import { apiReference } from "#/docs/api-reference";
import { docPages } from "#/docs/pages";
import { docsTabs } from "#/docs/tabs";
import { byLocale, type Locale } from "#/i18n/locales";

function pageEntries(locale: Locale): Array<SearchEntry> {
	return [...docPages[locale].values()].flatMap((page) => {
		const location = locate(docsTabs[locale], page.href);
		return pageSearchEntries(
			page,
			location ? groupTrail(location.tab, location.group).join(" · ") : "",
		);
	});
}

/** Each locale's pages and sections, and the API operations every locale shares. */
export const searchIndex = byLocale(
	(locale): ReadonlyArray<SearchEntry> => [
		...pageEntries(locale),
		...apiReference.operations.map(operationSearchEntry),
	],
);

/** The words readers use for the same thing, any of which finds the pages using another. */
export const searchSynonyms: Readonly<Record<Locale, SynonymGroups>> = {
	fr: [
		["remboursement", "refund"],
		["prélèvement", "SEPA", "mandat"],
		["3-D Secure", "3DS", "authentification forte"],
		["webhook", "notification"],
		["erreur", "code d’erreur"],
		["clé API", "clé secrète", "authentification"],
	],
	en: [
		["refund", "reimbursement"],
		["direct debit", "SEPA", "mandate"],
		["3-D Secure", "3DS", "strong customer authentication"],
		["webhook", "notification"],
		["API key", "secret key", "authentication"],
	],
};

export const searchSuggestions = byLocale(
	(locale): ReadonlyArray<SearchEntry> =>
		navigationSuggestions(docsTabs[locale]),
);
