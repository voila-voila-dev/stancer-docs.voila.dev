import { BackpackIcon, CheckIcon, LockSimpleIcon } from "@phosphor-icons/react";
import { cn } from "@voila.dev/ui/utils";
import type { ReactNode } from "react";

import { DiagramFrame } from "#/components/diagrams/diagram-frame";
import { useLocale } from "#/components/locale-context";
import { siteMessages } from "#/i18n/messages";

function Screen({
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

function Line({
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

function Field({ children }: { children: ReactNode }) {
	return (
		<span className="block truncate rounded-md border border-border bg-foreground/[0.02] px-2 py-1.5 text-[0.6875rem] text-foreground tabular-nums">
			{children}
		</span>
	);
}

function ScreenButton({ className, children }: { className: string; children: ReactNode }) {
	return (
		<span
			className={cn("mt-auto block rounded-lg px-2 py-2 text-center font-semibold", className)}
		>
			{children}
		</span>
	);
}

/** What the payer sees: the shop, the hosted payment page, the shop again. A drawing, not a capture. */
export function CheckoutJourney({ caption }: { caption?: string }) {
	const { checkout } = siteMessages[useLocale()].diagrams;
	return (
		<DiagramFrame {...(caption ? { caption } : {})}>
			<ol className="m-0 flex list-none flex-col gap-6 p-0 sm:flex-row sm:gap-4">
				<Screen address={checkout.cartAddress} label={checkout.cartLabel}>
					<span className="flex items-center gap-2.5">
						<span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-docs-caution/15 text-docs-caution">
							<BackpackIcon className="size-6" weight="duotone" />
						</span>
						<span className="min-w-0">
							<span className="block truncate font-semibold text-foreground">{checkout.item}</span>
							<span className="block truncate text-muted-foreground">{checkout.quantity}</span>
						</span>
					</span>
					<span className="my-3.5 flex flex-col gap-1.5 border-border border-t pt-3">
						<Line label={checkout.subtotal} value={checkout.subtotalAmount} />
						<Line label={checkout.shipping} value={checkout.shippingAmount} />
						<Line label={checkout.total} value={checkout.amount} strong />
					</span>
					<ScreenButton className="bg-foreground text-background">
						{checkout.checkoutButton}
					</ScreenButton>
				</Screen>
				<Screen address="payment.stancer.com" label={checkout.paymentLabel} highlight>
					<span className="text-muted-foreground">{checkout.order}</span>
					<span className="mt-0.5 font-semibold text-foreground text-xl leading-7 tracking-tight">
						{checkout.amount}
					</span>
					<span className="my-3 flex flex-col gap-2">
						<Field>4000 0025 0000 0003</Field>
						<span className="grid grid-cols-2 gap-2">
							<Field>{checkout.expiry}</Field>
							<Field>CVC</Field>
						</span>
					</span>
					<ScreenButton className="bg-site-accent text-primary-foreground">
						{checkout.payButton}
					</ScreenButton>
				</Screen>
				<Screen address={checkout.doneAddress} label={checkout.doneLabel}>
					<span className="my-auto flex flex-col items-center text-center">
						<span className="flex size-11 items-center justify-center rounded-full bg-docs-success/15 text-docs-success">
							<CheckIcon className="size-5" weight="bold" />
						</span>
						<span className="mt-3 font-semibold text-foreground text-sm leading-5">
							{checkout.doneTitle}
						</span>
						<span className="mt-0.5 text-muted-foreground">{checkout.doneText}</span>
					</span>
					<span className="flex flex-col gap-1.5 border-border border-t pt-3">
						<Line label={checkout.order} value={checkout.amount} strong />
					</span>
				</Screen>
			</ol>
		</DiagramFrame>
	);
}
