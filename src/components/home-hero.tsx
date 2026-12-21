import { DocsLink } from "@voila.dev/ui-platform/docs";
import type { ReactNode } from "react";

interface HeroAction {
	label: string;
	href: string;
}

/** What the home page opens with: the promise, two ways in, and the code that keeps it. */
export function HomeHero({
	title,
	lead,
	primary,
	secondary,
	children,
}: {
	title: string;
	lead: string;
	primary: HeroAction;
	secondary: HeroAction;
	/** The code sample. */
	children: ReactNode;
}) {
	return (
		<header className="grid items-center gap-10 lg:grid-cols-2">
			<div className="min-w-0">
				<h1 className="text-balance font-heading font-semibold text-[2.5rem] text-foreground leading-[1.1] tracking-[-0.03em] sm:text-5xl">
					{title}
				</h1>
				<p className="mt-4 text-foreground/75 text-lg leading-8">{lead}</p>
				<div className="mt-7 flex flex-wrap gap-3 text-docs-sm">
					<DocsLink
						href={primary.href}
						className="rounded-xl bg-primary px-4 py-2.5 text-primary-foreground no-underline hover:opacity-90"
					>
						{primary.label}
					</DocsLink>
					<DocsLink
						href={secondary.href}
						className="rounded-xl border border-border px-4 py-2.5 no-underline hover:border-foreground/25"
					>
						{secondary.label}
					</DocsLink>
				</div>
			</div>
			<div className="min-w-0">{children}</div>
		</header>
	);
}
