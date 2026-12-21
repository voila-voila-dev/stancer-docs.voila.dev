# stancer-docs.voila.dev

An **unofficial**, easier to read developer documentation for the [Stancer](https://www.stancer.com) payment API (v2), in French and English, maintained by [voila.dev](https://voila.dev).

The reference stays the official documentation: [docs.stancer.com](https://docs.stancer.com). This site invents nothing:

- every page ends with a link to the official pages it is based on;
- what the official docs leave unsaid is marked « Non documenté officiellement » / "Not officially documented" instead of being guessed;
- the API reference is generated from the official OpenAPI file.

Not affiliated with Stancer.

## Stack

Static site, fully prerendered: TanStack Start, React, MDX and the docs generator of `@voila.dev/platform` / `@voila.dev/ui-platform`. Served by a Cloudflare static-assets Worker.

## Commands

Requires [bun](https://bun.sh).

| Command | What it does |
| --- | --- |
| `bun install` | Install dependencies |
| `bun run dev` | Local dev server with hot reload |
| `bun run build` | Prerender every page into `dist/client`, then check none is missing |
| `bun run preview` | Serve the build with wrangler, as in production |
| `bun test` | Content checks: frontmatter, navigation, FR/EN pairs, internal links |
| `bun run check-types` | TypeScript |
| `bun run ci` | Types, tests and build |
| `bun run sync` | Re-fetch the official docs and OpenAPI file, update `official/` and write `official/SYNC-REPORT.md` |
| `bun run sync:check` | Same comparison, writes nothing, exits 1 when the official docs changed |

## Keeping up with the official docs

`official/manifest.json` holds a SHA-256 of every official page (EN and FR) and `official/openapi.json` the official OpenAPI file. The `official-docs` workflow runs `sync:check` every morning: a red run means Stancer changed something. Then run `bun run sync`, read the report and update the guides.

Local copies of the official pages (`official/pages/`) are kept out of git: only their hashes are published.

## Layout

- `content/docs/{fr,en}/`: guides in MDX, FR at `/`, EN at `/en/`
- `content/docs/navigation.ts`: sidebar
- `src/`: app (routes, components, i18n, styles)
- `scripts/sync/`: official docs sync
- `official/`: snapshot of the official sources
