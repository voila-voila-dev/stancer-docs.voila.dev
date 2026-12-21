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
				{
					label: "Démarrer",
					pages: [
						"index",
						"quickstart",
						"guides/choose-integration",
						"guides/api-keys",
					],
				},
				{
					label: "Encaisser",
					pages: [
						"guides/card-payment",
						"guides/iframe",
						"guides/3d-secure",
						"guides/capture",
						"guides/saved-card",
						"guides/sepa-direct-debit",
					],
				},
				{
					label: "Suivre",
					pages: [
						"guides/payment-lifecycle",
						"guides/webhooks",
						"guides/refunds",
						"guides/disputes",
						"guides/payouts",
					],
				},
				{
					label: "Produire",
					pages: [
						"guides/idempotency",
						"guides/errors",
						"guides/decline-codes",
						"guides/test-data",
						"guides/go-live",
					],
				},
			],
		},
		{ label: "Référence API", icon: "code", apiReference: true },
	],
	en: [
		{
			label: "Guides",
			icon: "book",
			groups: [
				{
					label: "Get started",
					pages: [
						"index",
						"quickstart",
						"guides/choose-integration",
						"guides/api-keys",
					],
				},
				{
					label: "Collect",
					pages: [
						"guides/card-payment",
						"guides/iframe",
						"guides/3d-secure",
						"guides/capture",
						"guides/saved-card",
						"guides/sepa-direct-debit",
					],
				},
				{
					label: "Follow",
					pages: [
						"guides/payment-lifecycle",
						"guides/webhooks",
						"guides/refunds",
						"guides/disputes",
						"guides/payouts",
					],
				},
				{
					label: "Go to production",
					pages: [
						"guides/idempotency",
						"guides/errors",
						"guides/decline-codes",
						"guides/test-data",
						"guides/go-live",
					],
				},
			],
		},
		{ label: "API Reference", icon: "code", apiReference: true },
	],
} as const satisfies Record<Locale, DocsNavigation<"book" | "code">>;
