import { mdxComponents } from "@voila.dev/ui-platform/docs";

import { CheckoutJourney } from "#/components/diagrams/checkout-journey";
import { HeaderAnatomy, HeaderPart } from "#/components/diagrams/header-anatomy";
import { RetryTimeline } from "#/components/diagrams/retry-timeline";
import { Message, Sequence } from "#/components/diagrams/sequence";
import { Status, StatusFlow } from "#/components/diagrams/status-flow";
import { HomeHero } from "#/components/home-hero";
import { RunsOn } from "#/components/runs-on";
import { Undocumented } from "#/components/undocumented";

/** Every MDX page can use these without importing them: the generator's, and the site's own. */
export const articleComponents = {
	...mdxComponents,
	CheckoutJourney,
	HeaderAnatomy,
	HeaderPart,
	HomeHero,
	Message,
	RetryTimeline,
	RunsOn,
	Sequence,
	Status,
	StatusFlow,
	Undocumented,
};
