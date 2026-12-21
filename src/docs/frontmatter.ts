import { Schema, SchemaIssue, SchemaTransformation } from "effect";

/** The host every source must point to: this site is written from the official docs only. */
export const OFFICIAL_DOCS_HOST = "docs.stancer.com";

function isOfficialUrl(value: string): boolean {
	try {
		const url = new URL(value);
		return url.protocol === "https:" && url.hostname === OFFICIAL_DOCS_HOST;
	} catch {
		return false;
	}
}

/** A calendar day written `YYYY-MM-DD`, one that exists. */
function isIsoDate(value: string): boolean {
	return (
		/^\d{4}-\d{2}-\d{2}$/u.test(value) &&
		!Number.isNaN(Date.parse(value)) &&
		new Date(value).toISOString().startsWith(value)
	);
}

const DocSource = Schema.Struct({
	label: Schema.NonEmptyString,
	href: Schema.String.check(
		Schema.makeFilter(isOfficialUrl, {
			expected: `an https URL on ${OFFICIAL_DOCS_HOST}`,
		}),
	),
});

const fields = {
	/** The page's h1. */
	title: Schema.NonEmptyString,
	/** The lead under the title, and the meta description. */
	description: Schema.NonEmptyString,
	/** A shorter title for the sidebar. */
	sidebarTitle: Schema.optional(
		Schema.NonEmptyString.check(Schema.isMaxLength(32)),
	),
	/** `home` gives the body the full width, without the page header and the outline. */
	layout: Schema.optional(Schema.Literal("home")),
	/** The official pages this page is written from. */
	sources: Schema.Array(DocSource).check(Schema.isMinLength(1)),
	/** The day the sources were last read. */
	lastVerified: Schema.String.check(
		Schema.makeFilter(isIsoDate, { expected: "a date (YYYY-MM-DD)" }),
	),
};

const KNOWN_KEYS: ReadonlySet<string> = new Set(Object.keys(fields));

/** A key the contract does not declare is refused, never dropped in silence. */
const noUnknownKeys = Schema.makeFilter<Readonly<Record<string, unknown>>>(
	(input) =>
		Object.keys(input)
			.filter((key) => !KNOWN_KEYS.has(key))
			.map((key) => ({
				path: [key],
				issue: new SchemaIssue.UnexpectedKey(Schema.Never.ast, input[key]),
			})),
);

const Frontmatter = Schema.Struct(fields);

/** The frontmatter every MDX page declares. */
export const DocFrontmatter = Schema.Record(Schema.String, Schema.Unknown)
	.check(noUnknownKeys)
	.pipe(
		Schema.decodeTo(Frontmatter, SchemaTransformation.passthroughSupertype()),
	);

export type DocFrontmatter = typeof Frontmatter.Type;

export type DocSource = DocFrontmatter["sources"][number];

const decode = Schema.decodeUnknownSync(DocFrontmatter);

/** The page's frontmatter, or an error naming the file and every problem. */
export function readFrontmatter(input: unknown, file: string): DocFrontmatter {
	try {
		return decode(input, { errors: "all" });
	} catch (error) {
		throw new Error(`Invalid frontmatter in ${file}: ${String(error)}`);
	}
}
