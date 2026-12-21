import type { Actor } from "#/components/diagrams/actors";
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
	/** Where the code of a step runs. */
	runsOn: { server: string; browser: string };
	diagrams: {
		actors: Readonly<Record<Actor, string>>;
		retries: {
			attempt: (attempt: number) => string;
			elapsed: (seconds: number) => string;
		};
		/** The seven days an authorization lasts. */
		calendar: {
			day: (day: number) => string;
			/** The same day, short enough for a calendar cell on a phone. */
			shortDay: (day: number) => string;
			authorized: string;
			captured: string;
			expired: string;
		};
		/** Where the payer types their card, one screen per integration. */
		integrations: {
			linkAddress: string;
			linkLabel: string;
			linkMessage: string;
			redirectLabel: string;
			iframeLabel: string;
		};
		/** The three screens the payer goes through. */
		checkout: {
			cartAddress: string;
			cartLabel: string;
			item: string;
			quantity: string;
			subtotal: string;
			subtotalAmount: string;
			shipping: string;
			shippingAmount: string;
			total: string;
			order: string;
			amount: string;
			checkoutButton: string;
			paymentLabel: string;
			expiry: string;
			payButton: string;
			doneAddress: string;
			doneLabel: string;
			doneTitle: string;
			doneText: string;
		};
	};
	stillStuckTitle: string;
	stillStuckBody: string;
	stillStuckLink: string;
}

/** A duration in its two largest units: `1 h 19 min`. */
function formatDuration(seconds: number, dayUnit: string): string {
	const units = [
		[Math.floor(seconds / 86_400), dayUnit],
		[Math.floor(seconds / 3600) % 24, "h"],
		[Math.floor(seconds / 60) % 60, "min"],
		[seconds % 60, "s"],
	] as const;
	const largest = units.findIndex(([value]) => value > 0);
	return units
		.slice(largest, largest + 2)
		.filter(([value]) => value > 0)
		.map(([value, unit]) => `${value}\u00a0${unit}`)
		.join(" ");
}

const fr: SiteMessages = {
	siteName: "stancer-docs",
	wordmark: ["stancer", ""],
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
			"Site indépendant, sans lien avec Stancer. « Stancer » désigne uniquement le produit documenté.",
	},
	languageSwitch: { label: "English", aria: "Read this page in English" },
	officialDocsLink: "Doc officielle",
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
	runsOn: { server: "Sur votre serveur", browser: "Dans le navigateur" },
	diagrams: {
		actors: {
			payer: "Payeur",
			server: "Votre serveur",
			stancer: "Stancer",
			bank: "Banque",
		},
		retries: {
			attempt: (attempt) => `n°\u00a0${attempt}`,
			elapsed: (seconds) => formatDuration(seconds, "j"),
		},
		calendar: {
			day: (day) => `J+${day}`,
			shortDay: (day) => `J+${day}`,
			authorized: "Le payeur valide, sa banque réserve les fonds",
			captured: "Vous expédiez, vous capturez",
			expired: "Sans capture, l’autorisation expire",
		},
		integrations: {
			linkAddress: "SMS ou e-mail",
			linkLabel: "Lien de paiement",
			linkMessage: "Bonjour, voici le lien pour régler votre commande :",
			redirectLabel: "Redirection",
			iframeLabel: "Iframe",
		},
		checkout: {
			cartAddress: "example.org/panier",
			cartLabel: "Votre site",
			item: "Sac à dos",
			quantity: "Quantité 1",
			subtotal: "Article",
			subtotalAmount: "44,90\u00a0€",
			shipping: "Livraison",
			shippingAmount: "5,00\u00a0€",
			total: "Total",
			order: "Commande 1042",
			amount: "49,90\u00a0€",
			checkoutButton: "Commander",
			paymentLabel: "La page de paiement",
			expiry: "MM / AA",
			payButton: "Payer 49,90\u00a0€",
			doneAddress: "example.org/merci",
			doneLabel: "Votre return_url",
			doneTitle: "Merci !",
			doneText: "Votre colis part demain.",
		},
	},
	stillStuckTitle: "Besoin d’aide ?",
	stillStuckBody:
		"Écrivez à l’équipe Stancer, ou passez par la rubrique Aide de votre Espace Client.",
	stillStuckLink: "Contacter le support",
};

const en: SiteMessages = {
	siteName: "stancer-docs",
	wordmark: ["stancer", ""],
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
	runsOn: { server: "On your server", browser: "In the browser" },
	diagrams: {
		actors: {
			payer: "Payer",
			server: "Your server",
			stancer: "Stancer",
			bank: "Bank",
		},
		retries: {
			attempt: (attempt) => `#${attempt}`,
			elapsed: (seconds) => formatDuration(seconds, "d"),
		},
		calendar: {
			day: (day) => `Day ${day}`,
			shortDay: (day) => `D+${day}`,
			authorized: "The payer confirms, their bank holds the funds",
			captured: "You ship, you capture",
			expired: "Without a capture, the authorization expires",
		},
		integrations: {
			linkAddress: "SMS or email",
			linkLabel: "Payment link",
			linkMessage: "Hello, here is the link to pay for your order:",
			redirectLabel: "Redirect",
			iframeLabel: "Iframe",
		},
		checkout: {
			cartAddress: "example.org/cart",
			cartLabel: "Your site",
			item: "Backpack",
			quantity: "Quantity 1",
			subtotal: "Item",
			subtotalAmount: "€44.90",
			shipping: "Shipping",
			shippingAmount: "€5.00",
			total: "Total",
			order: "Order 1042",
			amount: "€49.90",
			checkoutButton: "Check out",
			paymentLabel: "The payment page",
			expiry: "MM / YY",
			payButton: "Pay €49.90",
			doneAddress: "example.org/thanks",
			doneLabel: "Your return_url",
			doneTitle: "Thank you!",
			doneText: "Your parcel ships tomorrow.",
		},
	},
	stillStuckTitle: "Need help?",
	stillStuckBody:
		"Email the Stancer team, or use the Help page of your User Area.",
	stillStuckLink: "Contact support",
};

export const siteMessages: Readonly<Record<Locale, SiteMessages>> = { fr, en };
