import type { ReactNode } from "react";

import { DiagramFrame } from "#/components/diagrams/diagram-frame";

/** An HTTP header taken apart: each `HeaderPart` is a piece of its value and what it holds. */
export function HeaderAnatomy({
	name,
	caption,
	children,
}: {
	name: string;
	caption?: string;
	children: ReactNode;
}) {
	return (
		<DiagramFrame {...(caption ? { caption } : {})}>
			<p className="font-medium font-mono text-foreground text-sm">{name}:</p>
			<dl className="mt-3 grid gap-3 sm:grid-cols-2">{children}</dl>
		</DiagramFrame>
	);
}

export function HeaderPart({ value, children }: { value: string; children: ReactNode }) {
	return (
		<div className="min-w-0">
			<dt className="truncate rounded-lg border border-site-accent/40 bg-site-accent/10 px-3 py-2 font-mono text-[0.8125rem] text-foreground">
				{value}
			</dt>
			<dd className="mt-1.5 px-1 text-muted-foreground text-sm leading-5">{children}</dd>
		</div>
	);
}
