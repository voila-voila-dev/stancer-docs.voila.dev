import {
	BankIcon,
	BracketsCurlyIcon,
	HardDrivesIcon,
	type Icon,
	UserIcon,
} from "@phosphor-icons/react";

/** Who takes part in a payment. Their names are in `messages.ts`. */
export type Actor = "payer" | "server" | "stancer" | "bank";

export const actorIcons: Readonly<Record<Actor, Icon>> = {
	payer: UserIcon,
	server: HardDrivesIcon,
	stancer: BracketsCurlyIcon,
	bank: BankIcon,
};
