import { BrowserIcon, HardDrivesIcon } from "@phosphor-icons/react";

import { useLocale } from "#/components/locale-context";
import { siteMessages } from "#/i18n/messages";

const sideIcons = { server: HardDrivesIcon, browser: BrowserIcon };

/** Under a step's heading: whether its code runs on the server or in the payer's browser. */
export function RunsOn({ side }: { side: keyof typeof sideIcons }) {
	const { runsOn } = siteMessages[useLocale()];
	const SideIcon = sideIcons[side];
	return (
		<p className="flex w-fit items-center gap-1.5 rounded-full border border-border px-2.5 py-0.5 font-medium text-foreground/80 text-xs leading-5">
			<SideIcon className="size-3.5" aria-hidden />
			{runsOn[side]}
		</p>
	);
}
