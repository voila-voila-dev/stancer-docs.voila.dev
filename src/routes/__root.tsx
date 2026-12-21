import {
	createRootRoute,
	HeadContent,
	Outlet,
	Scripts,
	useRouterState,
} from "@tanstack/react-router";
import type { ReactNode } from "react";

import { DocsLayout } from "#/components/docs-layout";
import { NotFound } from "#/components/not-found";
import { pageLocaleOf } from "#/components/use-docs-navigation";
import { docsThemeScript } from "#/docs/theme";
import { languageTags } from "#/i18n/locales";
import appCss from "#/styles/app.css?url";

export const Route = createRootRoute({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{ name: "viewport", content: "width=device-width, initial-scale=1" },
			{ name: "theme-color", content: "#fafafa" },
		],
		links: [
			{ rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
			{ rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
			{ rel: "stylesheet", href: appCss },
		],
		// Before the first paint, so a reader who chose the dark theme never sees the light one.
		scripts: [{ children: docsThemeScript }],
	}),
	shellComponent: RootDocument,
	component: RootLayout,
	notFoundComponent: NotFound,
});

function RootDocument({ children }: { children: ReactNode }) {
	const locale = useRouterState({
		select: (state) => pageLocaleOf(state.location.pathname),
	});
	return (
		// The theme script sets the `dark` class before React hydrates.
		<html lang={languageTags[locale]} suppressHydrationWarning>
			<head>
				<HeadContent />
			</head>
			<body className="min-h-screen bg-background font-sans text-foreground antialiased">
				{children}
				<Scripts />
			</body>
		</html>
	);
}

function RootLayout() {
	return (
		<DocsLayout>
			<Outlet />
		</DocsLayout>
	);
}
