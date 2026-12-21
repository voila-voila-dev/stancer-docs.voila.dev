import { mdxComponents } from "@voila.dev/ui-platform/docs";

import { CaptureCalendar } from "#/components/diagrams/capture-calendar";
import { CheckoutJourney } from "#/components/diagrams/checkout-journey";
import { HeaderAnatomy, HeaderPart } from "#/components/diagrams/header-anatomy";
import { IntegrationScreens } from "#/components/diagrams/integration-screens";
import { Exit, Lifecycle, Stage } from "#/components/diagrams/lifecycle";
import { RetryTimeline } from "#/components/diagrams/retry-timeline";
import { Message, Sequence } from "#/components/diagrams/sequence";
import { Status, StatusFlow } from "#/components/diagrams/status-flow";
import { HomeHero } from "#/components/home-hero";
import { RunsOn } from "#/components/runs-on";
import { Term } from "#/components/term";

/** Every MDX page can use these without importing them: the generator's, and the site's own. */
export const articleComponents = {
	...mdxComponents,
	CaptureCalendar,
	CheckoutJourney,
	Exit,
	HeaderAnatomy,
	HeaderPart,
	HomeHero,
	IntegrationScreens,
	Lifecycle,
	Message,
	RetryTimeline,
	RunsOn,
	Sequence,
	Stage,
	Status,
	StatusFlow,
	Term,
};
