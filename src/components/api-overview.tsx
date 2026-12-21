import { referenceMarkdown } from "@voila.dev/platform/docs/api-reference";
import {
	Chip,
	CodePanel,
	CodePre,
	DocsFooter,
	DocsGuideProvider,
	DocsLink,
	DocsPage,
	DocsPageHeader,
	methodTone,
	PageActions,
	Sources,
	useDocs,
} from "@voila.dev/ui-platform/docs";

import { guideOf } from "#/components/page-guide";
import { apiReference } from "#/docs/api-reference";
import { API_REFERENCE_ROOT } from "#/docs/roots";
import { apiReferenceLocale } from "#/i18n/locales";
import { siteMessages } from "#/i18n/messages";
import { absoluteUrl, OFFICIAL_API_PAGE_URL, OFFICIAL_OPENAPI_URL } from "#/site/config";

const messages = siteMessages[apiReferenceLocale];

const OVERVIEW_SOURCES = [
	{ label: messages.api.specificationSource, href: OFFICIAL_OPENAPI_URL },
	{ label: messages.api.apiPageSource, href: OFFICIAL_API_PAGE_URL },
];

/** The API reference's landing page: the base URL and every endpoint, by tag, then its sources. */
export function ApiOverview() {
	const { navigation, messages: docs } = useDocs();
	const { location } = navigation;
	return (
		<DocsGuideProvider guide={guideOf(OVERVIEW_SOURCES)}>
			<DocsPage>
				<DocsPageHeader
					trail={location ? [location.group.label] : []}
					title={`${apiReference.title} ${apiReference.version}`}
					description={messages.api.overviewLead}
					actions={
						<PageActions
							source={async () =>
								referenceMarkdown(apiReference, { baseUrl: docs.api.baseUrl })
							}
							url={absoluteUrl(API_REFERENCE_ROOT)}
						/>
					}
				/>
				<CodePanel
					tabs={[
						{
							label: docs.api.baseUrl,
							content: <CodePre>{apiReference.serverUrl}</CodePre>,
						},
					]}
				/>
				{apiReference.tags.map((tag) => (
					<section key={tag.slug} className="mt-12">
						<h2 className="font-heading font-semibold text-2xl text-foreground tracking-[-0.01em]">
							{tag.name}
						</h2>
						{tag.description ? (
							<p className="mt-2 text-foreground/75 leading-7">{tag.description}</p>
						) : null}
						<ul className="mt-5 divide-y divide-border overflow-hidden rounded-2xl border border-border">
							{tag.operations.map((operation) => (
								<li key={operation.href}>
									<DocsLink
										href={operation.href}
										className="flex items-center gap-3 px-4 py-3.5 transition-colors hover:bg-foreground/[0.03]"
									>
										<Chip
											tone={methodTone(operation.method)}
											size="xs"
											className="w-12 justify-center"
										>
											{operation.method}
										</Chip>
										<span className="min-w-0 flex-1 font-medium text-foreground">
											{operation.summary}
										</span>
										<code className="hidden font-mono text-docs-sm text-muted-foreground sm:block">
											{operation.path}
										</code>
									</DocsLink>
								</li>
							))}
						</ul>
					</section>
				))}
				<Sources />
				<DocsFooter />
			</DocsPage>
		</DocsGuideProvider>
	);
}
