import { type Locale, languageTags, rootLocale } from "#/i18n/locales";
import { siteMessages } from "#/i18n/messages";
import { absoluteUrl } from "#/site/config";

/** The image a link preview shows (LinkedIn, Slack, X…), the same for every page. */
const SHARE_IMAGE = { path: "/og.png", width: 1200, height: 630 } as const;

export interface Alternate {
	locale: Locale;
	path: string;
}

export interface SeoOptions {
	/** The page's own path: its canonical URL. */
	path: string;
	title: string;
	description: string;
	locale: Locale;
	/** The same page in every locale it is written in, itself included. */
	alternates?: ReadonlyArray<Alternate>;
	noIndex?: boolean;
}

/** `Premier paiement · stancer-docs`, or the site's name alone on its home. */
export function pageTitle(title: string, locale: Locale): string {
	const { siteName } = siteMessages[locale];
	return title === siteName ? title : `${title} · ${siteName}`;
}

function alternateLinks(alternates: ReadonlyArray<Alternate>) {
	if (alternates.length < 2) {
		return [];
	}
	const root = alternates.find((alternate) => alternate.locale === rootLocale);
	return [
		...alternates.map((alternate) => ({
			rel: "alternate",
			hrefLang: languageTags[alternate.locale],
			href: absoluteUrl(alternate.path),
		})),
		...(root
			? [{ rel: "alternate", hrefLang: "x-default", href: absoluteUrl(root.path) }]
			: []),
	];
}

/** A route's `head()`: title, description, canonical, hreflang and Open Graph. */
export function seo(options: SeoOptions) {
	const url = absoluteUrl(options.path);
	return {
		meta: [
			{ title: options.title },
			{ name: "description", content: options.description },
			...(options.noIndex ? [{ name: "robots", content: "noindex" }] : []),
			{ property: "og:type", content: "article" },
			{ property: "og:site_name", content: siteMessages[options.locale].siteName },
			{ property: "og:title", content: options.title },
			{ property: "og:description", content: options.description },
			{ property: "og:url", content: url },
			{ property: "og:locale", content: languageTags[options.locale].replace("-", "_") },
			{ property: "og:image", content: absoluteUrl(SHARE_IMAGE.path) },
			{ property: "og:image:width", content: String(SHARE_IMAGE.width) },
			{ property: "og:image:height", content: String(SHARE_IMAGE.height) },
			{ property: "og:image:alt", content: siteMessages[options.locale].siteName },
			{ name: "twitter:card", content: "summary_large_image" },
		],
		links: [
			...(options.noIndex ? [] : [{ rel: "canonical", href: url }]),
			...alternateLinks(options.alternates ?? []),
		],
	};
}
