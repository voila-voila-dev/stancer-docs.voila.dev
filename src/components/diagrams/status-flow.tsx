import { cn } from "@voila.dev/ui/utils";
import type { ReactNode } from "react";

import { DiagramFrame } from "#/components/diagrams/diagram-frame";

const TONES = {
	neutral: "bg-foreground/40",
	active: "bg-docs-info",
	success: "bg-docs-success",
	danger: "bg-destructive",
} as const;

/** The statuses an object goes through, in order: a row from `sm` up, a column on a phone. */
export function StatusFlow({ caption, children }: { caption?: string; children: ReactNode }) {
	return (
		<DiagramFrame {...(caption ? { caption } : {})}>
			<ol className="m-0 flex list-none flex-col gap-7 p-0 sm:flex-row">{children}</ol>
		</DiagramFrame>
	);
}

/** One status of a `StatusFlow`: its value in the API, and what it means in a few words. */
export function Status({
	name,
	tone = "neutral",
	children,
}: {
	name: string;
	tone?: keyof typeof TONES;
	children: ReactNode;
}) {
	return (
		<li className="relative m-0 min-w-0 flex-1 rounded-xl border border-border bg-background px-3 py-3 after:absolute after:top-full after:left-1/2 after:flex after:h-7 after:-translate-x-1/2 after:items-center after:text-foreground/50 after:content-['↓'] last:after:hidden sm:after:inset-y-0 sm:after:left-full sm:after:h-auto sm:after:w-7 sm:after:translate-x-0 sm:after:justify-center sm:after:content-['→']">
			<span className="flex items-center gap-1.5 font-medium font-mono text-[0.8125rem] sm:text-xs text-foreground leading-5">
				<span className={cn("size-1.5 shrink-0 rounded-full", TONES[tone])} aria-hidden />
				{name}
			</span>
			<span className="mt-1 block text-muted-foreground text-sm leading-5">{children}</span>
		</li>
	);
}
