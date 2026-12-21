import type { ReactNode } from "react";

import { DiagramFrame } from "#/components/diagrams/diagram-frame";
import { Field, Line, Screen, ScreenButton } from "#/components/diagrams/screen";
import { useLocale } from "#/components/locale-context";
import { siteMessages } from "#/i18n/messages";

/** The card form Stancer hosts, wherever it is shown. */
function CardForm({ expiry, children }: { expiry: string; children: ReactNode }) {
	return (
		<>
			<span className="my-3 flex flex-col gap-2">
				<Field>4000 0025 0000 0003</Field>
				<span className="grid grid-cols-2 gap-2">
					<Field>{expiry}</Field>
					<Field>CVC</Field>
				</span>
			</span>
			<ScreenButton>{children}</ScreenButton>
		</>
	);
}

/** Where the payer types their card with a link, a redirect and an iframe. Drawings, not captures. */
export function IntegrationScreens({ caption }: { caption?: string }) {
	const { checkout, integrations } = siteMessages[useLocale()].diagrams;
	return (
		<DiagramFrame {...(caption ? { caption } : {})}>
			<ol className="m-0 flex list-none flex-col gap-6 p-0 sm:flex-row sm:gap-4">
				<Screen address={integrations.linkAddress} label={integrations.linkLabel}>
					<span className="my-auto block rounded-2xl rounded-bl-sm bg-foreground/5 px-3 py-2.5 text-foreground">
						{integrations.linkMessage}
						<span className="mt-1.5 block text-site-accent underline">
							payment.<wbr />stancer.com/…
						</span>
					</span>
				</Screen>
				<Screen address="payment.stancer.com" label={integrations.redirectLabel}>
					<Line label={checkout.order} value={checkout.amount} strong />
					<CardForm expiry={checkout.expiry}>{checkout.payButton}</CardForm>
				</Screen>
				<Screen address={checkout.cartAddress} label={integrations.iframeLabel}>
					<Line label={checkout.order} value={checkout.amount} strong />
					<span className="mt-3 flex flex-1 flex-col -mx-1.5 rounded-lg border border-site-accent/60 border-dashed px-1.5 pb-1.5">
						<CardForm expiry={checkout.expiry}>{checkout.payButton}</CardForm>
					</span>
				</Screen>
			</ol>
		</DiagramFrame>
	);
}
