import { Callout } from "@voila.dev/ui-platform/docs";
import type { ReactNode } from "react";

import { useLocale } from "#/components/locale-context";
import { siteMessages } from "#/i18n/messages";

/** What the official docs leave out or leave ambiguous: said so, never guessed. */
export function Undocumented({ children }: { children: ReactNode }) {
	const locale = useLocale();
	return (
		<div data-undocumented="">
			<Callout variant="warning" title={siteMessages[locale].undocumentedTitle}>
				{children}
			</Callout>
		</div>
	);
}
