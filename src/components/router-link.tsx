import { Link } from "@tanstack/react-router";
import type { DocsLinkComponent } from "@voila.dev/ui-platform/docs";
import type { ComponentProps } from "react";

/** `/guides/refunds#capture` split into what the router takes apart. */
export function routeOf(href: string) {
	const [to = href, hash] = href.split("#");
	return { to, hash };
}

/** The docs' links inside the site, through the router: client-side navigation. */
export function RouterLink({ href, ...props }: ComponentProps<DocsLinkComponent>) {
	const { to, hash } = routeOf(href);
	return <Link to={to} hash={hash} {...props} />;
}
