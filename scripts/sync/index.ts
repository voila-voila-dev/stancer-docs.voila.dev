/**
 * Mirrors the official Stancer documentation into `official/` and reports what changed.
 *
 *   bun run sync          fetch, write the new snapshot and `official/SYNC-REPORT.md`
 *   bun run sync:check    fetch and compare only; exits 1 when the official docs moved
 *
 * The snapshot is the source of truth our pages are written from: a change here is a
 * page of ours to review, never one to regenerate blindly.
 */
import { mkdir, readdir, rm } from "node:fs/promises";
import path from "node:path";

import {
	comparePages,
	type Json,
	operationsOf,
	type PageChange,
	schemasOf,
} from "#scripts/sync/compare";
import { articleMarkdown } from "#scripts/sync/html-to-markdown";
import {
	fetchText,
	OFFICIAL_OPENAPI_URL,
	OFFICIAL_SITEMAP_URL,
	type OfficialPage,
	pagesInSitemap,
} from "#scripts/sync/official-source";

const ROOT = path.join(import.meta.dir, "../..");
const SNAPSHOT_DIRECTORY = path.join(ROOT, "official");
const PAGES_DIRECTORY = path.join(SNAPSHOT_DIRECTORY, "pages");
const OPENAPI_FILE = path.join(SNAPSHOT_DIRECTORY, "openapi.json");
const MANIFEST_FILE = path.join(SNAPSHOT_DIRECTORY, "manifest.json");
const REPORT_FILE = path.join(SNAPSHOT_DIRECTORY, "SYNC-REPORT.md");
const CONCURRENCY = 6;

interface Snapshot {
	pages: Map<string, string>;
	sources: Map<string, string>;
	openapi: Json;
}

async function readPreviousSnapshot(): Promise<Snapshot> {
	const pages = new Map<string, string>();
	const sources = new Map<string, string>();
	const manifest = Bun.file(MANIFEST_FILE);
	if (await manifest.exists()) {
		const entries: Record<string, string> = (await manifest.json()).pages;
		for (const [key, url] of Object.entries(entries)) {
			sources.set(key, url);
			const file = Bun.file(path.join(PAGES_DIRECTORY, `${key}.md`));
			if (await file.exists()) {
				pages.set(key, await file.text());
			}
		}
	}
	const openapiFile = Bun.file(OPENAPI_FILE);
	const openapi: Json = (await openapiFile.exists()) ? await openapiFile.json() : {};
	return { pages, sources, openapi };
}

async function inBatches<T, R>(
	items: ReadonlyArray<T>,
	size: number,
	work: (item: T) => Promise<R>,
): Promise<R[]> {
	const results: R[] = [];
	for (let start = 0; start < items.length; start += size) {
		results.push(...(await Promise.all(items.slice(start, start + size).map(work))));
	}
	return results;
}

async function fetchCurrentSnapshot(): Promise<Snapshot> {
	const official = pagesInSitemap(await fetchText(OFFICIAL_SITEMAP_URL));
	const fetched = await inBatches(official, CONCURRENCY, async (page: OfficialPage) => ({
		page,
		markdown: articleMarkdown(await fetchText(page.url)),
	}));
	const pages = new Map<string, string>();
	const sources = new Map<string, string>();
	for (const { page, markdown } of fetched) {
		const key = `${page.locale}/${page.key}`;
		sources.set(key, page.url);
		pages.set(
			key,
			markdown ?? "<!-- The official page has no article body. -->\n",
		);
	}
	const openapi: Json = JSON.parse(await fetchText(OFFICIAL_OPENAPI_URL));
	return { pages, sources, openapi };
}

async function writeSnapshot(snapshot: Snapshot): Promise<void> {
	await rm(PAGES_DIRECTORY, { recursive: true, force: true });
	for (const [key, markdown] of snapshot.pages) {
		const file = path.join(PAGES_DIRECTORY, `${key}.md`);
		await mkdir(path.dirname(file), { recursive: true });
		await Bun.write(file, markdown);
	}
	await Bun.write(OPENAPI_FILE, `${JSON.stringify(snapshot.openapi, null, "\t")}\n`);
	const manifest = {
		origin: "https://docs.stancer.com",
		openapi: OFFICIAL_OPENAPI_URL,
		pages: Object.fromEntries([...snapshot.sources].sort(([a], [b]) => a.localeCompare(b))),
	};
	await Bun.write(MANIFEST_FILE, `${JSON.stringify(manifest, null, "\t")}\n`);
}

function section(title: string, changes: ReadonlyArray<PageChange>): string {
	if (changes.length === 0) {
		return `## ${title}\n\nNo change.\n`;
	}
	const lines = changes.map((change) => `- **${change.kind}** \`${change.path}\``);
	const patches = changes
		.filter((change) => change.patch)
		.map((change) => `\n<details><summary>${change.path}</summary>\n\n\`\`\`diff\n${change.patch}\`\`\`\n\n</details>`);
	return `## ${title}\n\n${lines.join("\n")}\n${patches.join("\n")}\n`;
}

function report(
	date: string,
	pages: ReadonlyArray<PageChange>,
	operations: ReadonlyArray<PageChange>,
	schemas: ReadonlyArray<PageChange>,
): string {
	const total = pages.length + operations.length + schemas.length;
	return [
		`# Sync report, ${date}`,
		"",
		total === 0
			? "The official documentation has not changed since the last snapshot."
			: `${total} difference(s) with the last snapshot. Review the pages of ours that cover them before publishing.`,
		"",
		section("Pages", pages),
		section("API operations", operations),
		section("API schemas", schemas),
	].join("\n");
}

async function snapshotFiles(): Promise<number> {
	try {
		return (await readdir(PAGES_DIRECTORY, { recursive: true })).length;
	} catch {
		return 0;
	}
}

async function main(): Promise<void> {
	const checkOnly = process.argv.includes("--check");
	const hadSnapshot = (await snapshotFiles()) > 0;
	const previous = await readPreviousSnapshot();
	const current = await fetchCurrentSnapshot();

	const pages = comparePages(previous.pages, current.pages);
	const operations = comparePages(
		operationsOf(previous.openapi),
		operationsOf(current.openapi),
	);
	const schemas = comparePages(schemasOf(previous.openapi), schemasOf(current.openapi));
	const date = new Date().toISOString().slice(0, 10);

	console.log(
		`${current.pages.size} pages, ${operationsOf(current.openapi).size} operations, ${schemasOf(current.openapi).size} schemas fetched.`,
	);
	console.log(
		`Differences: ${pages.length} page(s), ${operations.length} operation(s), ${schemas.length} schema(s).`,
	);
	for (const change of [...pages, ...operations, ...schemas]) {
		console.log(`  ${change.kind.padEnd(7)} ${change.path}`);
	}

	if (checkOnly) {
		process.exitCode = pages.length + operations.length + schemas.length > 0 ? 1 : 0;
		return;
	}
	await writeSnapshot(current);
	await Bun.write(
		REPORT_FILE,
		hadSnapshot ? report(date, pages, operations, schemas) : `# Sync report, ${date}\n\nFirst snapshot.\n`,
	);
	console.log(`Snapshot written to official/, report in official/SYNC-REPORT.md.`);
}

await main();
