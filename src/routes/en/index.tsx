import { createFileRoute } from "@tanstack/react-router";

import { DocPageView, loadDocPage } from "#/components/doc-route";
import { seo } from "#/site/seo";

export const Route = createFileRoute("/en/")({
	loader: () => loadDocPage("en", ""),
	head: ({ loaderData }) => (loaderData ? seo(loaderData.seo) : {}),
	component: EnglishHome,
});

function EnglishHome() {
	const { locale, slug } = Route.useLoaderData();
	return <DocPageView locale={locale} slug={slug} />;
}
