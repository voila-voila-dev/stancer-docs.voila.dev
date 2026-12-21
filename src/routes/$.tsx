import { createFileRoute } from "@tanstack/react-router";

import { DocPageView, loadDocPage } from "#/components/doc-route";
import { seo } from "#/site/seo";

export const Route = createFileRoute("/$")({
	loader: ({ params }) => loadDocPage("fr", params._splat ?? ""),
	head: ({ loaderData }) => (loaderData ? seo(loaderData.seo) : {}),
	component: FrenchPage,
});

function FrenchPage() {
	const { locale, slug } = Route.useLoaderData();
	return <DocPageView locale={locale} slug={slug} />;
}
