import { DocsLink } from "@voila.dev/ui-platform/docs";

import { type Locale, localizedPath } from "#/i18n/locales";
import { siteMessages } from "#/i18n/messages";

/** The site's own text wordmark: no logo, nothing of the documented product's identity. */
export function Brand({ locale }: { locale: Locale }) {
	const messages = siteMessages[locale];
	return (
		<DocsLink
			href={localizedPath(locale, "/")}
			aria-label={messages.homeAria}
			className="flex items-baseline gap-2"
		>
			<span className="font-mono font-semibold text-foreground text-sm tracking-tight">
				{messages.siteName}
			</span>
			<span className="text-muted-foreground text-xs">{messages.brandBy}</span>
		</DocsLink>
	);
}
