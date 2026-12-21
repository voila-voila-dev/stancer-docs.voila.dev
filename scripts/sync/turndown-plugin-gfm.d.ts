declare module "turndown-plugin-gfm" {
	import type TurndownService from "turndown";

	/** Tables, strikethrough and task lists, as GitHub renders them. */
	export const gfm: TurndownService.Plugin;
}
