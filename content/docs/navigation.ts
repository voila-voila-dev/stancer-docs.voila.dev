import type { DocsNavigation } from "@voila.dev/platform/docs";

import type { Locale } from "#/i18n/locales";

/**
 * The sidebar of each locale: its groups, and the pages of
 * `content/docs/<locale>` they list by slug (the path inside the locale folder,
 * without `.mdx`). The API Reference tab is generated from the OpenAPI
 * specification. `navigation.test.ts` fails while a page is missing from here,
 * listed twice, or named here without its file.
 */
export const docsNavigation = {
	fr: [
		{
			label: "Guides",
			icon: "book",
			groups: [
				{ label: "Démarrer", pages: ["index", "quickstart"] },
				{
					label: "Guides",
					pages: [
						"guides/card-payment",
						"guides/3d-secure",
						"guides/capture",
						"guides/refunds",
						"guides/sepa-direct-debit",
						"guides/webhooks",
						"guides/idempotency",
						"guides/errors",
						"guides/test-data",
					],
				},
				{ label: "À propos", pages: ["about"] },
			],
		},
		{ label: "Référence API", icon: "code", apiReference: true },
	],
	en: [
		{
			label: "Guides",
			icon: "book",
			groups: [
				{ label: "Get started", pages: ["index", "quickstart"] },
				{
					label: "Guides",
					pages: [
						"guides/card-payment",
						"guides/3d-secure",
						"guides/capture",
						"guides/refunds",
						"guides/sepa-direct-debit",
						"guides/webhooks",
						"guides/idempotency",
						"guides/errors",
						"guides/test-data",
					],
				},
				{ label: "About", pages: ["about"] },
			],
		},
		{ label: "API Reference", icon: "code", apiReference: true },
	],
} as const satisfies Record<Locale, DocsNavigation<"book" | "code">>;
