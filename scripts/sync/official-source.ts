/** Where the official Stancer documentation lives, and which part of it we mirror. */
export const OFFICIAL_ORIGIN = "https://docs.stancer.com";
export const OFFICIAL_SITEMAP_URL = `${OFFICIAL_ORIGIN}/sitemap.xml`;
export const OFFICIAL_OPENAPI_URL = `${OFFICIAL_ORIGIN}/api/openapi.json`;

/** The official site also has an Italian version; we only document French and English. */
export const MIRRORED_LOCALES = ["en", "fr"] as const;
export type MirroredLocale = (typeof MIRRORED_LOCALES)[number];

export interface OfficialPage {
	locale: MirroredLocale;
	/** The page's path inside its locale, without extension: `Concepts/Payments`, `index` for a folder. */
	key: string;
	url: string;
}

const USER_AGENT = "stancer-docs.voila.dev sync (+https://stancer-docs.voila.dev)";

export async function fetchText(url: string): Promise<string> {
	const response = await fetch(url, { headers: { "user-agent": USER_AGENT } });
	if (!response.ok) {
		throw new Error(`GET ${url} answered ${response.status}`);
	}
	return response.text();
}

function isMirroredLocale(value: string): value is MirroredLocale {
	return MIRRORED_LOCALES.some((locale) => locale === value);
}

/** `https://docs.stancer.com/fr/Concepts/Payments.html` → `{ locale: "fr", key: "Concepts/Payments" }`. */
export function pageOf(url: string): OfficialPage | undefined {
	const path = new URL(url).pathname.replace(/^\//u, "");
	const [locale = "", ...rest] = path.split("/");
	if (!isMirroredLocale(locale)) {
		return undefined;
	}
	const inner = rest.join("/");
	const key =
		inner === "" || inner.endsWith("/")
			? `${inner}index`
			: inner.replace(/\.html$/u, "");
	return { locale, key, url };
}

export function pagesInSitemap(sitemap: string): ReadonlyArray<OfficialPage> {
	const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/gu)].map(
		(match) => match[1] ?? "",
	);
	return urls
		.map(pageOf)
		.filter((page): page is OfficialPage => page !== undefined)
		.sort((a, b) => `${a.locale}/${a.key}`.localeCompare(`${b.locale}/${b.key}`));
}
