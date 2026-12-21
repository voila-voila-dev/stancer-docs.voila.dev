import { cn } from "@voila.dev/ui/utils";

import { DiagramFrame } from "#/components/diagrams/diagram-frame";
import { useLocale } from "#/components/locale-context";
import { elapsedAtEachAttempt } from "#/docs/webhook-retries";
import { siteMessages } from "#/i18n/messages";

const attempts = elapsedAtEachAttempt();
const first = attempts[0] ?? 1;
const last = attempts.at(-1) ?? first;

/** The attempts named under the axis: fewer on a phone, where the names would overlap. */
const LABELLED: ReadonlySet<number> = new Set([1, 5, 8, 11, 15]);
const LABELLED_FROM_SM: ReadonlySet<number> = new Set([11]);

/** Attempts run from seconds to days: only a logarithmic axis shows them all. */
function positionOf(seconds: number): number {
	return (Math.log(seconds / first) / Math.log(last / first)) * 100;
}

/** Every delivery attempt of a webhook, on a logarithmic time axis. */
export function RetryTimeline({ caption }: { caption?: string }) {
	const { retries } = siteMessages[useLocale()].diagrams;
	return (
		<DiagramFrame {...(caption ? { caption } : {})}>
			<ol className="relative mx-5 my-0 h-14 list-none p-0">
				<span className="absolute inset-x-0 top-2 h-px bg-foreground/20" aria-hidden />
				{attempts.map((seconds, index) => {
					const attempt = index + 1;
					return (
						<li
							key={seconds}
							className="absolute top-0 m-0 flex -translate-x-1/2 flex-col items-center p-0"
							style={{ left: `${positionOf(seconds)}%` }}
						>
							<span
								className={cn(
									"my-1 size-2 rounded-full",
									attempt === attempts.length ? "bg-destructive" : "bg-site-accent",
								)}
								aria-hidden
							/>
							<span
								className={cn(
									"mt-1 whitespace-nowrap text-center text-muted-foreground text-xs leading-4",
									!LABELLED.has(attempt) && "sr-only",
									LABELLED_FROM_SM.has(attempt) && "max-sm:sr-only",
								)}
							>
								<span className="block font-medium text-foreground">
									{retries.attempt(attempt)}
								</span>
								{retries.elapsed(seconds)}
							</span>
						</li>
					);
				})}
			</ol>
		</DiagramFrame>
	);
}
