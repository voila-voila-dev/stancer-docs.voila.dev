import { CheckIcon } from "@phosphor-icons/react";

import { DiagramFrame } from "#/components/diagrams/diagram-frame";
import { Field, Line, Screen, ScreenButton } from "#/components/diagrams/screen";
import { useLocale } from "#/components/locale-context";
import { siteMessages } from "#/i18n/messages";

/** What the payer sees: the shop, the hosted payment page, the shop again. A drawing, not a capture. */
export function CheckoutJourney({ caption }: { caption?: string }) {
	const { checkout } = siteMessages[useLocale()].diagrams;
	return (
		<DiagramFrame {...(caption ? { caption } : {})}>
			<ol className="m-0 flex list-none flex-col gap-6 p-0 sm:flex-row sm:gap-4">
				<Screen address={checkout.cartAddress} label={checkout.cartLabel}>
					<span className="flex items-center gap-2.5">
						<img
							src="/images/backpack.webp"
							alt=""
							width={176}
							height={176}
							className="m-0 size-12 shrink-0 rounded-lg object-cover"
						/>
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
					<ScreenButton>{checkout.checkoutButton}</ScreenButton>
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
					<ScreenButton>{checkout.payButton}</ScreenButton>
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
