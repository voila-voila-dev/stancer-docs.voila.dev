import type { Locale } from "#/i18n/locales";
import { siteMessages } from "#/i18n/messages";
import { STANCER_URL, VOILA_URL } from "#/site/config";

/** What every page ends with: who maintains the site, and the two sites it points to. */
export function SiteFooter({ locale }: { locale: Locale }) {
	const { footer } = siteMessages[locale];
	return (
		<>
			<p className="max-w-md">{footer.disclaimer}</p>
			<nav className="flex items-center gap-4">
				<a href={STANCER_URL} className="hover:text-foreground">
					{footer.stancerLink}
				</a>
				<a href={VOILA_URL} className="hover:text-foreground">
					{footer.voilaLink}
				</a>
			</nav>
		</>
	);
}
