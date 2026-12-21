import { cn } from "@voila.dev/ui/utils";
import type { ReactNode } from "react";

import { DiagramFrame } from "#/components/diagrams/diagram-frame";
import { STATUS_TONES, type StatusTone } from "#/components/diagrams/status-tones";

/** Every status an object can take: the expected path runs down, and each step names its ways out. */
export function Lifecycle({ caption, children }: { caption?: string; children: ReactNode }) {
	return (
		<DiagramFrame {...(caption ? { caption } : {})}>
			<ol className="mx-auto my-0 flex max-w-xl list-none flex-col gap-7 p-0">{children}</ol>
		</DiagramFrame>
	);
}

/** One step of a `Lifecycle`. Its children are the `Exit`s that leave the expected path there. */
export function Stage({
	name,
	means,
	tone = "neutral",
	children,
}: {
	/** The status in the API. Absent for a step that has none. */
	name?: string;
	means: string;
	tone?: StatusTone;
	children?: ReactNode;
}) {
	return (
		<li className="group/stage relative m-0 grid gap-2 p-0 sm:grid-cols-2 sm:gap-x-10">
			<div className="relative self-start rounded-xl border border-border bg-background px-3 py-3 sm:self-stretch">
				{name ? <StatusName name={name} tone={tone} /> : null}
				<span
					className={cn(
						"block text-sm leading-5",
						name ? "mt-1 text-muted-foreground" : "font-medium text-foreground",
					)}
				>
					{means}
				</span>
			</div>
			{children ? (
				<ul className="m-0 flex list-none flex-col justify-center gap-2 p-0 ps-6 sm:ps-0">
					{children}
				</ul>
			) : null}
			<span
				aria-hidden
				className="absolute top-full left-3 flex h-7 items-center text-foreground/70 group-last/stage:hidden sm:left-1/4"
			>
				↓
			</span>
		</li>
	);
}

/** A status that ends the expected path. */
export function Exit({
	name,
	tone = "danger",
	children,
}: {
	name: string;
	tone?: StatusTone;
	children: ReactNode;
}) {
	return (
		<li className="relative m-0 rounded-xl border border-border border-dashed px-3 py-2 before:absolute before:inset-y-0 before:-left-5 before:flex before:items-center before:text-foreground/70 before:content-['→'] sm:before:-left-7">
			<StatusName name={name} tone={tone} />
			<span className="block text-muted-foreground text-sm leading-5">{children}</span>
		</li>
	);
}

function StatusName({ name, tone }: { name: string; tone: StatusTone }) {
	return (
		<span className="flex items-center gap-1.5 font-medium font-mono text-[0.8125rem] text-foreground leading-5">
			<span className={cn("size-1.5 shrink-0 rounded-full", STATUS_TONES[tone])} aria-hidden />
			{name}
		</span>
	);
}
