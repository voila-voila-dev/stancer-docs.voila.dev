import { cn } from "@voila.dev/ui/utils";
import { createContext, type CSSProperties, type ReactNode, useContext } from "react";

import { type Actor, actorIcons } from "#/components/diagrams/actors";
import { DiagramFrame } from "#/components/diagrams/diagram-frame";
import { useLocale } from "#/components/locale-context";
import { siteMessages } from "#/i18n/messages";

const ActorsContext = createContext<ReadonlyArray<Actor>>([]);

function laneCenter(lane: number, lanes: number): number {
	return ((lane + 0.5) / lanes) * 100;
}

function ActorHeader({ actor }: { actor: Actor }) {
	const { actors } = siteMessages[useLocale()].diagrams;
	const ActorIcon = actorIcons[actor];
	return (
		<div className="flex flex-col items-center gap-1.5 text-center">
			<span
				className={cn(
					"flex size-10 items-center justify-center rounded-xl border border-border bg-background text-foreground",
					actor === "server" && "border-site-accent/50 text-site-accent",
				)}
			>
				<ActorIcon className="size-5" aria-hidden />
			</span>
			<span className="font-medium text-foreground text-sm leading-5">{actors[actor]}</span>
		</div>
	);
}

/**
 * Who sends what to whom, in order. From `sm` up, one lane per actor and an arrow
 * per message; on a phone, a numbered list naming both ends of each message.
 */
export function Sequence({
	actors,
	caption,
	children,
}: {
	actors: ReadonlyArray<Actor>;
	caption?: string;
	children: ReactNode;
}) {
	return (
		<ActorsContext value={actors}>
			<DiagramFrame {...(caption ? { caption } : {})}>
				<div
					className="hidden sm:grid"
					style={{ gridTemplateColumns: `repeat(${actors.length}, minmax(0, 1fr))` }}
					aria-hidden
				>
					{actors.map((actor) => (
						<ActorHeader key={actor} actor={actor} />
					))}
				</div>
				<div className="relative sm:pt-3 sm:pb-2">
					<div className="absolute inset-0 hidden sm:block" aria-hidden>
						{actors.map((actor, lane) => (
							<span
								key={actor}
								className="absolute inset-y-0 border-foreground/15 border-l border-dashed"
								style={{ left: `${laneCenter(lane, actors.length)}%` }}
							/>
						))}
					</div>
					<ol className="relative m-0 flex list-none flex-col gap-4 p-0 [counter-reset:message] sm:gap-2.5">
						{children}
					</ol>
				</div>
			</DiagramFrame>
		</ActorsContext>
	);
}

/** One arrow of a `Sequence`. Without `to`, something the actor does alone. */
export function Message({
	from,
	to,
	highlight = false,
	children,
}: {
	from: Actor;
	to?: Actor;
	/** The step the diagram is about. */
	highlight?: boolean;
	children: ReactNode;
}) {
	const lanes = useContext(ActorsContext);
	const { actors } = siteMessages[useLocale()].diagrams;
	const fromLane = lanes.indexOf(from);
	const toLane = to ? lanes.indexOf(to) : fromLane;
	if (fromLane === -1 || toLane === -1) {
		throw new Error(`Message from ${from} to ${to}: not an actor of this Sequence`);
	}
	const laneWidth = 100 / lanes.length;
	const alone = fromLane === toLane;
	const position = {
		"--message-start": `${alone ? fromLane * laneWidth : laneCenter(Math.min(fromLane, toLane), lanes.length)}%`,
		"--message-width": `${alone ? laneWidth : Math.abs(toLane - fromLane) * laneWidth}%`,
	} as CSSProperties;
	return (
		<li
			style={position}
			className="relative m-0 ps-9 [counter-increment:message] sm:ms-(--message-start) sm:w-(--message-width) sm:p-0"
		>
			<span className="block text-muted-foreground text-xs leading-5 sm:sr-only">
				{actors[from]}
				{to ? ` → ${actors[to]}` : ""}
			</span>
			<span className="block text-foreground text-sm leading-5 sm:flex sm:justify-center sm:px-2.5 sm:text-center sm:text-[0.8125rem]">
				<span
					className={cn(
						"before:absolute before:start-0 before:top-1 before:flex before:size-6 before:items-center before:justify-center before:rounded-full before:bg-foreground/10 before:font-semibold before:text-xs before:content-[counter(message)] sm:rounded-md sm:bg-docs-canvas sm:px-1 sm:py-0.5 sm:before:static sm:before:me-1.5 sm:before:inline-flex sm:before:size-4.5 sm:before:text-[0.6875rem]",
						highlight && "before:bg-site-accent before:text-primary-foreground",
						alone && "sm:border sm:border-border sm:bg-background sm:px-2 sm:py-1.5",
					)}
				>
					{children}
				</span>
			</span>
			{alone ? null : <Arrow leftwards={toLane < fromLane} highlight={highlight} />}
		</li>
	);
}

function Arrow({ leftwards, highlight }: { leftwards: boolean; highlight: boolean }) {
	return (
		<span
			aria-hidden
			className={cn(
				"relative mt-0.5 hidden h-2.5 text-foreground/50 sm:block",
				highlight && "text-site-accent",
				leftwards && "-scale-x-100",
			)}
		>
			<span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-current" />
			<svg viewBox="0 0 8 10" className="absolute end-0 top-0 h-2.5 w-2 fill-current">
				<title>→</title>
				<path d="M0 0 8 5 0 10Z" />
			</svg>
		</span>
	);
}
