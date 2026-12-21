import { createFileRoute } from "@tanstack/react-router";

import { NotFound } from "#/components/not-found";
import { rootLocale } from "#/i18n/locales";
import { siteMessages } from "#/i18n/messages";
import { pageTitle } from "#/site/seo";

/** Prerendered to `/404.html`, which the static-assets Worker answers every unknown URL with. */
export const Route = createFileRoute("/404")({
	head: () => {
		const { notFound } = siteMessages[rootLocale];
		return {
			meta: [
				{ title: pageTitle(notFound.title, rootLocale) },
				{ name: "description", content: notFound.description },
				{ name: "robots", content: "noindex" },
			],
		};
	},
	component: NotFound,
});
