import type { ReactNode } from "react";

/** The panel every diagram sits on, with the sentence that sums it up underneath. */
export function DiagramFrame({ caption, children }: { caption?: string; children: ReactNode }) {
	return (
		<figure className="my-8">
			<div className="rounded-2xl border border-border bg-docs-canvas p-4 sm:p-6">{children}</div>
			{caption ? (
				<figcaption className="mt-3 text-center text-muted-foreground text-sm leading-6">
					{caption}
				</figcaption>
			) : null}
		</figure>
	);
}
