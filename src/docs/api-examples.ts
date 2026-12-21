import {
	type ApiOperation,
	type ApiSecurityScheme,
	type ApiMarkdownLabels,
	curlOf,
	fetchOf,
	operationMarkdown,
} from "@voila.dev/platform/docs/api-reference";

/**
 * The official docs authenticate with HTTP Basic: the API key as the username
 * and an empty password (https://docs.stancer.com/en/API.html). The generator
 * writes an Authorization header for a Bearer scheme only, so the examples are
 * generated with one and its header is swapped for Basic credentials.
 */
const PLACEHOLDER_SCHEME: ApiSecurityScheme = {
	key: "Bearer",
	type: "http",
	scheme: "bearer",
};

const API_KEY_PLACEHOLDER = "<API_KEY>";

const CURL_BEARER_LINE = "  --header 'Authorization: Bearer <token>'";
const CURL_BASIC_LINE = `  --user '${API_KEY_PLACEHOLDER}:'`;

const FETCH_BEARER_LINE = '    Authorization: "Bearer <token>",';
const FETCH_BASIC_LINE = "    Authorization: `Basic ${btoa(`${apiKey}:`)}`,";
const FETCH_API_KEY_LINE = `const apiKey = "${API_KEY_PLACEHOLDER}"; // stest_… in test, sprod_… in live`;

function withPlaceholderAuth(operation: ApiOperation): ApiOperation {
	return { ...operation, security: [PLACEHOLDER_SCHEME] };
}

function replaceLine(code: string, line: string, replacement: string): string {
	if (!code.includes(line)) {
		throw new Error(
			`The generated example no longer holds ${JSON.stringify(line)}: update src/docs/api-examples.ts`,
		);
	}
	return code.replace(line, replacement);
}

function isAuthenticated(operation: ApiOperation): boolean {
	return operation.security.length > 0;
}

/** The operation's cURL call, authenticated with `--user <API_KEY>:`. */
export function curlExample(operation: ApiOperation, serverUrl: string): string {
	if (!isAuthenticated(operation)) {
		return curlOf(operation, serverUrl);
	}
	return replaceLine(
		curlOf(withPlaceholderAuth(operation), serverUrl),
		CURL_BEARER_LINE,
		CURL_BASIC_LINE,
	);
}

/** The operation's `fetch` call in TypeScript, with an HTTP Basic Authorization header. */
export function fetchExample(operation: ApiOperation, serverUrl: string): string {
	if (!isAuthenticated(operation)) {
		return fetchOf(operation, serverUrl);
	}
	const call = replaceLine(
		fetchOf(withPlaceholderAuth(operation), serverUrl),
		FETCH_BEARER_LINE,
		FETCH_BASIC_LINE,
	);
	return `${FETCH_API_KEY_LINE}\n${call}`;
}

/** The operation's page as Markdown, for the "copy page" action, with the same cURL call. */
export function operationMarkdownExample(
	operation: ApiOperation,
	serverUrl: string,
	labels: ApiMarkdownLabels,
): string {
	if (!isAuthenticated(operation)) {
		return operationMarkdown(operation, serverUrl, labels);
	}
	return replaceLine(
		operationMarkdown(withPlaceholderAuth(operation), serverUrl, labels),
		CURL_BEARER_LINE,
		CURL_BASIC_LINE,
	);
}
