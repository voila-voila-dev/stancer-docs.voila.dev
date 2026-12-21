import { createFileRoute } from "@tanstack/react-router";

import { ApiOverview } from "#/components/api-overview";
import { seo } from "#/site/seo";

export const Route = createFileRoute("/api/")({
	loader: async () => (await import("#/docs/head")).apiOverviewData(),
	head: ({ loaderData }) => (loaderData ? seo(loaderData.seo) : {}),
	component: ApiOverview,
});
