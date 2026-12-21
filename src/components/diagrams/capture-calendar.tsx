import { CheckIcon, LockSimpleIcon, XIcon } from "@phosphor-icons/react";
import { cn } from "@voila.dev/ui/utils";

import { DiagramFrame } from "#/components/diagrams/diagram-frame";
import { useLocale } from "#/components/locale-context";
import { siteMessages } from "#/i18n/messages";

/** The days an authorization lasts before it expires, as Stancer's API page gives it. */
const AUTHORIZATION_DAYS = 7;

const days = Array.from({ length: AUTHORIZATION_DAYS + 1 }, (_, day) => day);

/** The week after an authorization: the funds are held, captured one day, or released at the end. */
export function CaptureCalendar({
	captureDay = 3,
	caption,
}: {
	/** The day the example captures. */
	captureDay?: number;
	caption?: string;
}) {
	const { calendar } = siteMessages[useLocale()].diagrams;
	const events = [
		{ day: 0, Icon: LockSimpleIcon, label: calendar.authorized, tone: "bg-foreground/10 text-foreground" },
		{
			day: captureDay,
			Icon: CheckIcon,
			label: calendar.captured,
			tone: "bg-site-accent text-primary-foreground",
		},
		{
			day: AUTHORIZATION_DAYS,
			Icon: XIcon,
			label: calendar.expired,
			tone: "bg-destructive/15 text-destructive",
		},
	];
	return (
		<DiagramFrame {...(caption ? { caption } : {})}>
			<div className="grid grid-cols-8 gap-1 sm:gap-2" aria-hidden>
				{days.map((day) => {
					const event = events.find((candidate) => candidate.day === day);
					return (
						<div
							key={day}
							className={cn(
								"flex h-16 flex-col items-center justify-center gap-1.5 rounded-lg border border-border bg-background sm:h-20 sm:rounded-xl",
								day === captureDay && "border-site-accent/60 ring-3 ring-site-accent/15",
								day === AUTHORIZATION_DAYS && "border-dashed",
							)}
						>
							<span className="whitespace-nowrap text-[0.6875rem] text-muted-foreground leading-4 sm:text-xs">
								{calendar.shortDay(day)}
							</span>
							{event ? (
								<span className={cn("flex size-6 items-center justify-center rounded-full", event.tone)}>
									<event.Icon className="size-3.5" weight="bold" />
								</span>
							) : (
								<span className="my-2.25 size-1.5 rounded-full bg-foreground/20" />
							)}
						</div>
					);
				})}
			</div>
			<ol className="m-0 mt-5 grid list-none gap-3 p-0 sm:grid-cols-3">
				{events.map(({ day, label }) => (
					<li key={day} className="m-0 p-0 text-sm leading-5">
						<span className="block font-medium text-foreground">{calendar.day(day)}</span>
						<span className="block text-muted-foreground">{label}</span>
					</li>
				))}
			</ol>
		</DiagramFrame>
	);
}
