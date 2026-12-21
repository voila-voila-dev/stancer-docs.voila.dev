import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import { docsMdx } from "@voila.dev/platform/docs/mdx";
import { defineConfig } from "vite";

import { SITE_URL } from "./src/site/config";

export default defineConfig({
	resolve: { tsconfigPaths: true },
	server: { port: 4310 },
	environments: {
		client: {
			build: {
				rolldownOptions: {
					output: {
						// Every page loads React and the router: one file instead of a dozen preloads.
						codeSplitting: {
							groups: [
								{
									name: "framework",
									test: /node_modules[\\/](react|react-dom|scheduler|use-sync-external-store|@tanstack|seroval|seroval-plugins|cookie-es)[\\/]/u,
								},
							],
						},
					},
				},
			},
		},
	},
	plugins: [
		tailwindcss(),
		docsMdx(),
		tanstackStart({
			prerender: {
				// Every page is prerendered and served as a static asset: no server runs.
				enabled: true,
				crawlLinks: true,
				// `/quickstart.html` served at `/quickstart`: slashless URLs, as canonical.
				autoSubfolderIndex: false,
				failOnError: true,
				concurrency: 8,
				retryCount: 2,
				retryDelay: 500,
				// In-page anchors would only re-render the same route.
				filter: (page) => !page.path.includes("#"),
			},
			pages: [
				// The index routes' slashed ids, which `/en` and `/api` already serve.
				...["/en/", "/api/"].map((path) => ({
					path,
					prerender: { enabled: false },
					sitemap: { exclude: true },
				})),
				{
					path: "/404",
					prerender: { enabled: true, outputPath: "/404.html" },
					sitemap: { exclude: true },
				},
			],
			sitemap: { enabled: true, host: SITE_URL },
		}),
		viteReact(),
	],
});
