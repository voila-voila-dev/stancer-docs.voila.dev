import { CheckCircleIcon, LockSimpleIcon } from "@phosphor-icons/react";
import { cn } from "@voila.dev/ui/utils";
import type { ReactNode } from "react";

import { DiagramFrame } from "#/components/diagrams/diagram-frame";
import { useLocale } from "#/components/locale-context";
import { siteMessages } from "#/i18n/messages";

function Screen({
	address,
	label,
	secure = false,
	children,
}: {
	address: string;
	label: string;
	secure?: boolean;
	children: ReactNode;
}) {
	return (
		<li className="m-0 flex min-w-0 flex-1 flex-col p-0">
			<div
				className={cn(
					"flex flex-1 flex-col overflow-hidden rounded-xl border border-border bg-background",
					secure && "border-site-accent/60 ring-3 ring-site-accent/15",
				)}
				aria-hidden
			>
				<div className="flex h-7 items-center gap-1 border-border border-b px-2.5 text-[0.6875rem] text-muted-foreground">
					<LockSimpleIcon className="size-3 shrink-0" />
					<span className="truncate">{address}</span>
				</div>
				<div className="flex min-h-44 flex-1 flex-col gap-2 p-3 text-xs leading-4">{children}</div>
			</div>
			<p className="mt-2.5 text-center text-foreground text-sm leading-5">{label}</p>
		</li>
	);
}

function Field({ children }: { children: ReactNode }) {
	return (
		<span className="block truncate rounded-md border border-border px-2 py-1.5 font-mono text-[0.6875rem] text-foreground">
			{children}
		</span>
	);
}

function PayButton({ children }: { children: ReactNode }) {
	return (
		<span className="mt-auto block rounded-md bg-site-accent px-2 py-1.5 text-center font-medium text-primary-foreground">
			{children}
		</span>
	);
}

/** What the payer sees: the shop, the hosted payment page, the shop again. A drawing, not a capture. */
export function CheckoutJourney({ caption }: { caption?: string }) {
	const { checkout } = siteMessages[useLocale()].diagrams;
	return (
		<DiagramFrame {...(caption ? { caption } : {})}>
			<ol className="m-0 flex list-none flex-col gap-5 p-0 sm:flex-row sm:gap-4">
				<Screen address={checkout.cartAddress} label={checkout.cartLabel}>
					<span className="font-semibold text-foreground">{checkout.cartTitle}</span>
					<span className="flex justify-between gap-2 text-muted-foreground">
						<span>{checkout.item}</span>
						<span>{checkout.amount}</span>
					</span>
					<PayButton>{checkout.checkoutButton}</PayButton>
				</Screen>
				<Screen address="payment.stancer.com" label={checkout.paymentLabel} secure>
					<span className="font-semibold text-foreground text-sm">{checkout.amount}</span>
					<Field>4000 0025 0000 0003</Field>
					<span className="grid grid-cols-2 gap-2">
						<Field>{checkout.expiry}</Field>
						<Field>CVC</Field>
					</span>
					<PayButton>{checkout.payButton}</PayButton>
				</Screen>
				<Screen address={checkout.doneAddress} label={checkout.doneLabel}>
					<span className="m-auto flex flex-col items-center gap-2 text-center">
						<CheckCircleIcon className="size-9 text-site-accent" weight="fill" />
						<span className="font-semibold text-foreground">{checkout.doneTitle}</span>
					</span>
				</Screen>
			</ol>
		</DiagramFrame>
	);
}
