import type { DocSource } from "@voila.dev/platform/docs";
import type { DocsPageGuide } from "@voila.dev/ui-platform/docs";

/** What the generator's guide components read: this site has no paths or variants, only sources. */
export function guideOf(
	sources: ReadonlyArray<DocSource>,
	lastVerified?: string,
): DocsPageGuide {
	return {
		prerequisites: [],
		next: [],
		usedIn: [],
		variants: [],
		sources,
		...(lastVerified ? { lastVerified } : {}),
	};
}
