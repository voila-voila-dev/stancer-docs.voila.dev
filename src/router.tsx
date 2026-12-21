import { createRouter } from "@tanstack/react-router";

import { NotFound } from "#/components/not-found";
import { routeTree } from "#/routeTree.gen";

/**
 * A page's body is its own chunk. Hydrating before it arrives would swap the
 * prerendered body for the empty fallback and back, a layout shift, so it
 * loads first.
 */
async function preloadPageBody(pathname: string): Promise<void> {
	const { preloadDocContentAt } = await import("#/docs/pages");
	await preloadDocContentAt(pathname).catch(() => undefined);
}

export function getRouter() {
	return createRouter({
		routeTree,
		hydrate: () => preloadPageBody(window.location.pathname),
		defaultPreload: "intent",
		defaultNotFoundComponent: NotFound,
		scrollRestoration: true,
		trailingSlash: "never",
	});
}

declare module "@tanstack/react-router" {
	interface Register {
		router: ReturnType<typeof getRouter>;
	}
}
