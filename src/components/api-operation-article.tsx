import type {
	ApiOperation,
	ApiParameter,
	ApiResponse,
} from "@voila.dev/platform/docs/api-reference";
import {
	exampleJson,
	exampleResponses,
} from "@voila.dev/platform/docs/api-reference";
import {
	Chip,
	CodePanel,
	CopyButton,
	DocsFooter,
	DocsGuideProvider,
	DocsPage,
	DocsPageHeader,
	HighlightedCode,
	methodTone,
	PageActions,
	SchemaFields,
	Sources,
	statusTone,
	useDocs,
} from "@voila.dev/ui-platform/docs";
import type { ReactNode } from "react";

import { guideOf } from "#/components/page-guide";
import {
	curlExample,
	fetchExample,
	operationMarkdownExample,
} from "#/docs/api-examples";
import { apiReference } from "#/docs/api-reference";
import { parametersNode, withFieldExamples } from "#/docs/schema-examples";
import { apiReferenceLocale } from "#/i18n/locales";
import { siteMessages } from "#/i18n/messages";
import { absoluteUrl, OFFICIAL_API_PAGE_URL, OFFICIAL_OPENAPI_URL } from "#/site/config";

/**
 * An operation's page, built from the generator's pieces like its own
 * `ApiOperationPage`, with three differences: the examples authenticate with
 * HTTP Basic as the official docs say, each field shows the specification's
 * example, and the page ends with its official source.
 */

const messages = siteMessages[apiReferenceLocale];

const PARAMETER_LOCATIONS: ReadonlyArray<ApiParameter["location"]> = [
	"path",
	"query",
	"header",
	"cookie",
];

const SCHEME_DESCRIPTIONS: Readonly<Record<string, string>> = {
	basic: messages.api.basicScheme,
	bearer: messages.api.bearerScheme,
};

/** Every operation page cites the specification and the page that states its authentication. */
const OPERATION_SOURCES = [
	{ label: messages.api.specificationSource, href: OFFICIAL_OPENAPI_URL },
	{ label: messages.api.apiPageSource, href: OFFICIAL_API_PAGE_URL },
];

function Section({
	title,
	aside,
	children,
}: {
	title: string;
	aside?: ReactNode;
	children: ReactNode;
}) {
	return (
		<section className="mt-12">
			<div className="mb-6 flex items-baseline justify-between gap-3">
				<h2 className="font-heading font-semibold text-2xl text-foreground tracking-[-0.01em]">
					{title}
				</h2>
				{aside}
			</div>
			{children}
		</section>
	);
}

function ContentType({ value }: { value: string }) {
	return <span className="font-mono text-muted-foreground text-xs">{value}</span>;
}

function ResponseItem({ response }: { response: ApiResponse }) {
	const { messages: docs } = useDocs();
	return (
		<li className="py-6 first:pt-0 last:pb-0">
			<div className="flex flex-wrap items-center gap-2">
				<Chip tone={statusTone(response.status)}>{response.status}</Chip>
				<span className="text-foreground">
					{response.body ? response.description : docs.api.noContent}
				</span>
				{response.body ? (
					<span className="ms-auto">
						<ContentType value={response.body.contentType} />
					</span>
				) : null}
			</div>
			{response.body ? (
				<div className="mt-5 border-border border-s ps-5">
					<SchemaFields
						node={withFieldExamples(response.body.schema, messages.api.exampleLabel)}
					/>
				</div>
			) : null}
		</li>
	);
}

function Authorization({ operation }: { operation: ApiOperation }) {
	const { messages: docs } = useDocs();
	return (
		<Section title={docs.api.authorization}>
			<p className="text-foreground/75 leading-7">{messages.api.authorizationLead}</p>
			<ul className="mt-3 list-disc space-y-2 ps-5 text-foreground/75 leading-7">
				{operation.security.map((scheme) => (
					<li key={scheme.key}>
						<code className="font-medium font-mono text-foreground">{scheme.key}</code>{" "}
						{scheme.description ??
							(scheme.scheme ? SCHEME_DESCRIPTIONS[scheme.scheme] : undefined) ??
							scheme.type}
					</li>
				))}
			</ul>
		</Section>
	);
}

/** The request in cURL and TypeScript, then the body of each success and of each failure the specification gives an example of. */
function Examples({ operation }: { operation: ApiOperation }) {
	const { messages: docs } = useDocs();
	const { serverUrl } = apiReference;
	const responses = exampleResponses(operation);
	return (
		<div className="space-y-4">
			<CodePanel
				tabs={[
					{
						label: "cURL",
						content: (
							<HighlightedCode code={curlExample(operation, serverUrl)} language="shell" />
						),
					},
					{
						label: messages.api.typescript,
						content: (
							<HighlightedCode
								code={fetchExample(operation, serverUrl)}
								language="javascript"
							/>
						),
					},
				]}
			/>
			{responses.length > 0 ? (
				<CodePanel
					tabs={responses.map((response) => ({
						label:
							responses.length > 1
								? `${docs.api.responseExample} ${response.status}`
								: docs.api.responseExample,
						content: (
							<HighlightedCode code={exampleJson(response.body.schema)} language="json" />
						),
					}))}
				/>
			) : null}
		</div>
	);
}

function Endpoint({ operation }: { operation: ApiOperation }) {
	const { messages: docs } = useDocs();
	const url = `${apiReference.serverUrl}${operation.path}`;
	return (
		<div className="mt-6 flex items-center gap-3 rounded-xl border border-border p-2.5">
			<Chip tone={methodTone(operation.method)} size="md">
				{operation.method}
			</Chip>
			<code className="min-w-0 flex-1 truncate font-mono text-foreground" title={url}>
				{operation.path}
			</code>
			{operation.deprecated ? <Chip tone="orange">{docs.api.deprecated}</Chip> : null}
			<CopyButton
				text={() => url}
				label={docs.api.copyUrl}
				copiedLabel={docs.api.copyUrlDone}
				className="size-7 justify-center rounded-lg hover:bg-foreground/5"
			/>
		</div>
	);
}

export function ApiOperationArticle({ operation }: { operation: ApiOperation }) {
	const { messages: docs } = useDocs();
	const examples = <Examples operation={operation} />;
	return (
		<DocsGuideProvider guide={guideOf(OPERATION_SOURCES)}>
			<DocsPage aside={examples} columns="examples">
				<DocsPageHeader
					trail={[operation.tag.name]}
					title={operation.summary}
					description={operation.description}
					actions={
						<PageActions
							source={async () =>
								operationMarkdownExample(operation, apiReference.serverUrl, docs.api)
							}
							url={absoluteUrl(operation.href)}
						/>
					}
				>
					<Endpoint operation={operation} />
				</DocsPageHeader>

				<div className="xl:hidden">{examples}</div>

				{operation.security.length > 0 ? <Authorization operation={operation} /> : null}

				{PARAMETER_LOCATIONS.map((where) => {
					const parameters = operation.parameters.filter(
						(parameter) => parameter.location === where,
					);
					return parameters.length > 0 ? (
						<Section key={where} title={docs.api.parameters[where]}>
							<SchemaFields node={parametersNode(parameters, messages.api.exampleLabel)} />
						</Section>
					) : null;
				})}

				{operation.requestBody ? (
					<Section
						title={docs.api.body}
						aside={<ContentType value={operation.requestBody.contentType} />}
					>
						<SchemaFields
							node={withFieldExamples(operation.requestBody.schema, messages.api.exampleLabel)}
						/>
					</Section>
				) : null}

				<Section title={docs.api.responses}>
					<ul className="divide-y divide-border">
						{operation.responses.map((response) => (
							<ResponseItem key={response.status} response={response} />
						))}
					</ul>
				</Section>

				<Sources />
				<DocsFooter />
			</DocsPage>
		</DocsGuideProvider>
	);
}
