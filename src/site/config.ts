/** Where the site is served and the addresses it points readers to. */
export const SITE_URL = "https://stancer-docs.voila.dev";

/** The official documentation this site is written from: the reference. */
export const OFFICIAL_DOCS_URL = "https://docs.stancer.com/";

/** The official OpenAPI specification the API reference is generated from. */
export const OFFICIAL_OPENAPI_URL = "https://docs.stancer.com/api/openapi.json";

/** The page of the official docs that states the API's base URL and its authentication. */
export const OFFICIAL_API_PAGE_URL = "https://docs.stancer.com/en/API.html";

/** The documented product's site. */
export const STANCER_URL = "https://www.stancer.com";

/** Stancer's support, as https://docs.stancer.com/en/Support.html gives it. */
export const STANCER_SUPPORT_URL = "mailto:support@stancer.com";

/** The maintainer's site. */
export const VOILA_URL = "https://voila.dev";

/**
 * The API's base URL. The specification declares no `servers`; the official
 * docs give this one (https://docs.stancer.com/en/API.html).
 */
export const STANCER_API_URL = "https://api.stancer.com";

/** Where the reader's light or dark choice is remembered. */
export const THEME_STORAGE_KEY = "stancer-docs:theme";

/** The audience the sidebar would remember: the site has one, so nothing to switch. */
export const AUDIENCE_STORAGE_KEY = "stancer-docs:audience";

/** A site path as an absolute URL: canonical links and hreflang need one. */
export function absoluteUrl(path: string): string {
	return `${SITE_URL}${path}`;
}
