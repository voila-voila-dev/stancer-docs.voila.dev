import type { ReactNode } from "react";

/** A value other pages link to by its own anchor: a status, a response code. */
export function Term({ id, children }: { id: string; children: ReactNode }) {
	return (
		<code
			id={id}
			className="scroll-mt-(--docs-top) target:bg-site-accent/20 target:outline-2 target:outline-site-accent"
		>
			{children}
		</code>
	);
}
