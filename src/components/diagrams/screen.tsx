import { LockSimpleIcon } from "@phosphor-icons/react";
import { cn } from "@voila.dev/ui/utils";
import type { ReactNode } from "react";

/** A browser window drawn in code, with what it shows named underneath. */
export function Screen({
	address,
	label,
	highlight = false,
	children,
}: {
	address: string;
	label: string;
	/** The screen Stancer hosts. */
	highlight?: boolean;
	children: ReactNode;
}) {
	return (
		<li className="m-0 flex min-w-0 flex-1 flex-col p-0">
			<div
				className={cn(
					"flex flex-1 flex-col overflow-hidden rounded-xl border border-border bg-background shadow-sm",
					highlight && "border-site-accent/60 ring-3 ring-site-accent/15",
				)}
				aria-hidden
			>
				<div className="flex h-8 items-center gap-2 border-border border-b bg-foreground/[0.03] px-2.5">
					<span className="flex gap-1">
						<span className="size-1.5 rounded-full bg-foreground/20" />
						<span className="size-1.5 rounded-full bg-foreground/20" />
						<span className="size-1.5 rounded-full bg-foreground/20" />
					</span>
					<span className="flex min-w-0 flex-1 items-center justify-center gap-1 rounded bg-foreground/5 px-1.5 text-[0.625rem] text-muted-foreground leading-4.5">
						<LockSimpleIcon className="size-2.5 shrink-0" weight="fill" />
						<span className="truncate">{address}</span>
					</span>
				</div>
				<div className="flex min-h-52 flex-1 flex-col p-3.5 text-xs leading-4">{children}</div>
			</div>
			<p className="mt-3 text-center font-medium text-foreground text-sm leading-5">{label}</p>
		</li>
	);
}

export function Line({
	label,
	value,
	strong = false,
}: {
	label: string;
	value: string;
	strong?: boolean;
}) {
	return (
		<span
			className={cn(
				"flex justify-between gap-2 text-muted-foreground",
				strong && "font-semibold text-foreground",
			)}
		>
			<span className="truncate">{label}</span>
			<span className="shrink-0 tabular-nums">{value}</span>
		</span>
	);
}

export function Field({ children }: { children: ReactNode }) {
	return (
		<span className="block truncate rounded-md border border-border bg-foreground/[0.02] px-2 py-1.5 text-[0.6875rem] text-foreground tabular-nums">
			{children}
		</span>
	);
}

export function ScreenButton({ children }: { children: ReactNode }) {
	return (
		<span className="mt-auto block rounded-lg bg-primary px-2 py-2 text-center font-semibold text-primary-foreground">
			{children}
		</span>
	);
}
