import { createFileRoute } from "@tanstack/react-router";

import { DocPageView, loadDocPage } from "#/components/doc-route";
import { seo } from "#/site/seo";

export const Route = createFileRoute("/")({
	loader: () => loadDocPage("fr", ""),
	head: ({ loaderData }) => (loaderData ? seo(loaderData.seo) : {}),
	component: FrenchHome,
});

function FrenchHome() {
	const { locale, slug } = Route.useLoaderData();
	return <DocPageView locale={locale} slug={slug} />;
}
