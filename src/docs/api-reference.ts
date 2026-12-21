import type {
	ApiOperation,
	ApiReference,
	ApiTag,
} from "@voila.dev/platform/docs/api-reference";
import { toApiReference } from "@voila.dev/platform/docs/api-reference";

import specification from "../../official/openapi.json" with { type: "json" };
import { API_REFERENCE_ROOT } from "#/docs/roots";
import { STANCER_API_URL } from "#/site/config";

function slugify(value: string): string {
	return value
		.toLowerCase()
		.replace(/[^a-z0-9]+/gu, "-")
		.replace(/^-+|-+$/gu, "");
}

/**
 * The specification's operation ids are generated (`list_cards_v2_cards__get`):
 * an operation is served under its summary instead (`/api/cards/list-cards`),
 * unless two operations of a tag share one, which keep the generated slug.
 */
function readableSlugs(tag: ApiTag): ApiTag {
	const slugs = tag.operations.map((operation) => slugify(operation.summary));
	const operations = tag.operations.map((operation, index): ApiOperation => {
		const readable = slugs[index] ?? "";
		const unique =
			readable !== "" && slugs.indexOf(readable) === slugs.lastIndexOf(readable);
		const slug = unique ? readable : operation.slug;
		return { ...operation, slug, href: `${API_REFERENCE_ROOT}/${tag.slug}/${slug}` };
	});
	return { ...tag, operations };
}

function withReadableSlugs(reference: ApiReference): ApiReference {
	const tags = reference.tags.map(readableSlugs);
	return {
		...reference,
		tags,
		operations: tags.flatMap((tag) => tag.operations),
	};
}

/** The reference generated from the official specification, as `scripts/sync` mirrors it. */
export const apiReference: ApiReference = withReadableSlugs(
	toApiReference(specification, {
		root: API_REFERENCE_ROOT,
		untaggedLabel: "General",
		fallbackServerUrl: STANCER_API_URL,
	}),
);
