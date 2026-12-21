import { DocsLink } from "@voila.dev/ui-platform/docs";

import { type Locale, localizedPath } from "#/i18n/locales";
import { siteMessages } from "#/i18n/messages";

/** The site's own mark: the payment card between `{ }` and the stancer-docs wordmark, never the documented product's identity. */
export function Brand({ locale }: { locale: Locale }) {
	const messages = siteMessages[locale];
	const [head, tail] = messages.wordmark;
	return (
		<DocsLink
			href={localizedPath(locale, "/")}
			aria-label={messages.homeAria}
			className="flex items-center gap-2.5"
		>
			<img src="/favicon.svg" alt="" width={28} height={28} className="size-7 rounded-md" />
			<span className="font-mono font-semibold text-foreground text-sm tracking-tight">
				{head}
				{tail ? <span className="text-site-accent">{tail}</span> : null}
			</span>
			<span className="text-muted-foreground text-xs">{messages.brandBy}</span>
		</DocsLink>
	);
}
