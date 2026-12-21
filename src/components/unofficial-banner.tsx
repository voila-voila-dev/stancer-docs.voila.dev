import type { Locale } from "#/i18n/locales";
import { siteMessages } from "#/i18n/messages";
import { OFFICIAL_DOCS_URL } from "#/site/config";

/** The notice every page opens with: this documentation is not Stancer's. */
export function UnofficialBanner({ locale }: { locale: Locale }) {
	const { banner } = siteMessages[locale];
	return (
		<div
			role="note"
			className="unofficial-banner fixed inset-x-0 top-0 z-50 flex items-center justify-center bg-foreground px-4 text-center text-background text-xs leading-4"
		>
			<p>
				{banner.lead}
				<a
					href={OFFICIAL_DOCS_URL}
					className="font-semibold underline underline-offset-2"
				>
					{banner.officialDocs}
				</a>
				{banner.end}
			</p>
		</div>
	);
}
