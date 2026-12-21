/**
 * Fails the build when a page of the sitemap was not prerendered.
 *
 * TanStack Start's prerender marks a page as seen before fetching it, so a page whose
 * first request fails (a cold start) is never retried and the build still succeeds.
 */
import path from "node:path";

const CLIENT_DIRECTORY = path.join(import.meta.dir, "../dist/client");

function fileOf(url: string): string {
	const pathname = new URL(url).pathname;
	return pathname === "/" ? "index.html" : `${pathname.replace(/^\//u, "")}.html`;
}

const sitemap = await Bun.file(path.join(CLIENT_DIRECTORY, "sitemap.xml")).text();
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/gu)].map((match) => match[1] ?? "");
const missing: string[] = [];
for (const url of urls) {
	if (!(await Bun.file(path.join(CLIENT_DIRECTORY, fileOf(url))).exists())) {
		missing.push(url);
	}
}
if (missing.length > 0 || urls.length === 0) {
	console.error(`Not prerendered (${missing.length}):\n${missing.join("\n")}`);
	process.exit(1);
}
console.log(`All ${urls.length} sitemap pages are prerendered.`);
