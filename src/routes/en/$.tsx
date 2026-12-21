import { createFileRoute } from "@tanstack/react-router";

import { DocPageView, loadDocPage } from "#/components/doc-route";
import { seo } from "#/site/seo";

export const Route = createFileRoute("/en/$")({
	loader: ({ params }) => loadDocPage("en", params._splat ?? ""),
	head: ({ loaderData }) => (loaderData ? seo(loaderData.seo) : {}),
	component: EnglishPage,
});

function EnglishPage() {
	const { locale, slug } = Route.useLoaderData();
	return <DocPageView locale={locale} slug={slug} />;
}
