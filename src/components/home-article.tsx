import { DocsFooter, DocsGuideProvider, Sources } from "@voila.dev/ui-platform/docs";
import { Suspense } from "react";

import { articleComponents } from "#/components/mdx-components";
import { guideOf } from "#/components/page-guide";
import type { DocPage } from "#/docs/pages";

/** A home page: its MDX body alone on the full width. The body opens with a `HomeHero`, which holds the h1. */
export function HomeArticle({ page }: { page: DocPage }) {
	const { Content } = page;
	return (
		<DocsGuideProvider guide={guideOf(page.sources, page.lastVerified)}>
			<article className="mx-auto max-w-5xl px-4 pt-10 text-docs-base sm:px-8 lg:px-12 lg:pt-16">
				<div className="docs-prose docs-flow">
					<Suspense fallback={null}>
						<Content components={articleComponents} />
					</Suspense>
				</div>
				<Sources />
				<DocsFooter />
			</article>
		</DocsGuideProvider>
	);
}
