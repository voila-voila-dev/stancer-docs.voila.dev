import { createFileRoute, notFound } from "@tanstack/react-router";
import { apiOperationAt } from "@voila.dev/platform/docs";

import { ApiOperationArticle } from "#/components/api-operation-article";
import { apiReference } from "#/docs/api-reference";
import { seo } from "#/site/seo";

export const Route = createFileRoute("/api/$tag/$operation")({
	loader: async ({ params }) => {
		const { apiOperationData } = await import("#/docs/head");
		const data = apiOperationData(params.tag, params.operation);
		if (!data) {
			throw notFound();
		}
		return data;
	},
	head: ({ loaderData }) => (loaderData ? seo(loaderData.seo) : {}),
	component: ApiOperationRoute,
});

function ApiOperationRoute() {
	const { tag, operation } = Route.useParams();
	const found = apiOperationAt(apiReference, tag, operation);
	return found ? <ApiOperationArticle operation={found} /> : null;
}
