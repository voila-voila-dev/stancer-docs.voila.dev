import { groupTrail } from "@voila.dev/platform/docs";
import {
	DocsFooter,
	DocsGuideProvider,
	DocsPage,
	DocsPageHeader,
	DocsToc,
	PageActions,
	Sources,
} from "@voila.dev/ui-platform/docs";
import { Suspense } from "react";

import { articleComponents } from "#/components/mdx-components";
import { guideOf } from "#/components/page-guide";
import { useDocsNavigation } from "#/components/use-docs-navigation";
import { type DocPage, loadDocSource } from "#/docs/pages";
import { absoluteUrl } from "#/site/config";

/** A guide: its header, its MDX body, the official pages it is written from, then the pager. */
export function DocsArticle({ page }: { page: DocPage }) {
	const { location } = useDocsNavigation();
	const { Content } = page;
	return (
		<DocsGuideProvider guide={guideOf(page.sources, page.lastVerified)}>
			<DocsPage aside={<DocsToc headings={page.headings} />}>
				<DocsPageHeader
					trail={location ? groupTrail(location.tab, location.group) : []}
					title={page.title}
					description={page.description}
					actions={
						<PageActions
							source={() => loadDocSource(page)}
							url={absoluteUrl(page.href)}
						/>
					}
				/>
				<div className="docs-prose docs-flow">
					{/* Hydration keeps the prerendered body until its chunk arrives. */}
					<Suspense fallback={null}>
						<Content components={articleComponents} />
					</Suspense>
				</div>
				<Sources />
				<DocsFooter />
			</DocsPage>
		</DocsGuideProvider>
	);
}
