import type { Locale } from "#/i18n/locales";

/** The site's own words, beside the docs chrome's (`docs-messages.ts`). */
export interface SiteMessages {
	/** The name of the site in a page title: "Premier paiement · stancer-docs". */
	siteName: string;
	/** The wordmark in two parts: the second is drawn in the accent colour. */
	wordmark: readonly [string, string];
	/** The home page's title and description. */
	homeTitle: string;
	homeAria: string;
	brandBy: string;
	banner: {
		/** The sentence before the link to the official docs. */
		lead: string;
		/** The link to the official docs. */
		officialDocs: string;
		/** What closes the sentence after the link. */
		end: string;
	};
	footer: {
		maintainedBy: string;
		stancerLink: string;
		voilaLink: string;
		disclaimer: string;
	};
	languageSwitch: {
		/** The other locale's name, in that locale. */
		label: string;
		aria: string;
	};
	officialDocsLink: string;
	undocumentedTitle: string;
	/** The heading of the sources box that ends every page. */
	sourcesTitle: string;
	notFound: {
		title: string;
		description: string;
		backHome: string;
	};
	navigation: {
		guidesTab: string;
		apiTab: string;
		getStarted: string;
		guides: string;
		about: string;
	};
	api: {
		overviewTitle: string;
		overviewLead: string;
		authorizationLead: string;
		basicScheme: string;
		bearerScheme: string;
		typescript: string;
		exampleLabel: string;
		specificationSource: string;
		apiPageSource: string;
	};
	stillStuckTitle: string;
	stillStuckBody: string;
	stillStuckLink: string;
}

const fr: SiteMessages = {
	siteName: "stancer-docs",
	wordmark: ["stancer", "-docs"],
	homeTitle: "Documentation développeur Stancer (non officielle)",
	homeAria: "Accueil de stancer-docs",
	brandBy: "par voila.dev",
	banner: {
		lead: "Documentation non officielle, maintenue par voila.dev. Référence : ",
		officialDocs: "la doc officielle Stancer",
		end: ".",
	},
	footer: {
		maintainedBy: "Maintenue par voila.dev",
		stancerLink: "stancer.com",
		voilaLink: "voila.dev",
		disclaimer:
			"Site indépendant, sans lien avec Stancer. « Stancer » désigne uniquement le produit documenté.",
	},
	languageSwitch: { label: "English", aria: "Read this page in English" },
	officialDocsLink: "Doc officielle",
	undocumentedTitle: "Non documenté officiellement",
	sourcesTitle: "Source :",
	notFound: {
		title: "Page introuvable",
		description:
			"Cette adresse ne correspond à aucune page de la documentation.",
		backHome: "Retour à l’accueil",
	},
	navigation: {
		guidesTab: "Guides",
		apiTab: "Référence API",
		getStarted: "Démarrer",
		guides: "Guides",
		about: "À propos",
	},
	api: {
		overviewTitle: "Vue d’ensemble",
		overviewLead:
			"Les endpoints de l’API Stancer v2, générés depuis la spécification OpenAPI officielle.",
		authorizationLead:
			"La spécification accepte l’un de ces schémas, au choix :",
		basicScheme:
			"HTTP Basic : votre clé API comme nom d’utilisateur, sans mot de passe.",
		bearerScheme:
			"Bearer : déclaré par la spécification, sans précision sur le jeton attendu.",
		typescript: "TypeScript",
		exampleLabel: "Exemple :",
		specificationSource: "Spécification OpenAPI officielle de Stancer",
		apiPageSource: "API (docs.stancer.com)",
	},
	stillStuckTitle: "Un doute ?",
	stillStuckBody:
		"Cette documentation n’est pas officielle : en cas d’écart, la doc officielle Stancer fait foi.",
	stillStuckLink: "Ouvrir la doc officielle Stancer",
};

const en: SiteMessages = {
	siteName: "stancer-docs",
	wordmark: ["stancer", "-docs"],
	homeTitle: "Stancer developer documentation (unofficial)",
	homeAria: "stancer-docs home",
	brandBy: "by voila.dev",
	banner: {
		lead: "Unofficial documentation, maintained by voila.dev. Reference: ",
		officialDocs: "the official Stancer docs",
		end: ".",
	},
	footer: {
		maintainedBy: "Maintained by voila.dev",
		stancerLink: "stancer.com",
		voilaLink: "voila.dev",
		disclaimer:
			"An independent site, not affiliated with Stancer. “Stancer” only names the documented product.",
	},
	languageSwitch: { label: "Français", aria: "Lire cette page en français" },
	officialDocsLink: "Official docs",
	undocumentedTitle: "Not officially documented",
	sourcesTitle: "Source:",
	notFound: {
		title: "Page not found",
		description: "This address matches no page of the documentation.",
		backHome: "Back to the home page",
	},
	navigation: {
		guidesTab: "Guides",
		apiTab: "API Reference",
		getStarted: "Get started",
		guides: "Guides",
		about: "About",
	},
	api: {
		overviewTitle: "Overview",
		overviewLead:
			"The endpoints of the Stancer API v2, generated from the official OpenAPI specification.",
		authorizationLead: "The specification accepts any one of these schemes:",
		basicScheme:
			"HTTP Basic: your API key as the username, with an empty password.",
		bearerScheme:
			"Bearer: declared by the specification, which does not say which token it takes.",
		typescript: "TypeScript",
		exampleLabel: "Example:",
		specificationSource: "Official Stancer OpenAPI specification",
		apiPageSource: "API (docs.stancer.com)",
	},
	stillStuckTitle: "In doubt?",
	stillStuckBody:
		"This documentation is unofficial: where they differ, the official Stancer docs prevail.",
	stillStuckLink: "Open the official Stancer docs",
};

export const siteMessages: Readonly<Record<Locale, SiteMessages>> = { fr, en };
