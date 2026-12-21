import { mdxComponents } from "@voila.dev/ui-platform/docs";

import { Undocumented } from "#/components/undocumented";

/** Every MDX page can use these without importing them: the generator's, and `Undocumented`. */
export const articleComponents = { ...mdxComponents, Undocumented };
