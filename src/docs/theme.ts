import { themeScript } from "@voila.dev/ui-platform/docs";

import { THEME_STORAGE_KEY } from "#/site/config";

/** Its own module: the root's head imports it, and whatever it imports lands in every page's chunk. */
export const docsThemeScript = themeScript(THEME_STORAGE_KEY);
