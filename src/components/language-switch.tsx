import { TranslateIcon } from "@phosphor-icons/react";

import { otherLocaleOf, translationHref } from "#/docs/translation";
import { type Locale, languageTags } from "#/i18n/locales";
import { siteMessages } from "#/i18n/messages";

/** A link to the page in the other language: a plain link, so the new page loads its own `<html lang>`. */
export function LanguageSwitch({
	locale,
	pathname,
}: {
	locale: Locale;
	pathname: string;
}) {
	const target = otherLocaleOf(locale);
	const { languageSwitch } = siteMessages[locale];
	return (
		<a
			href={translationHref(pathname, target)}
			hrefLang={languageTags[target]}
			lang={languageTags[target]}
			title={languageSwitch.aria}
			className="inline-flex h-8 items-center gap-1.5 rounded-lg px-2.5 font-medium text-foreground/80 text-sm hover:bg-foreground/5 hover:text-foreground"
		>
			<TranslateIcon className="size-4" aria-hidden />
			{languageSwitch.label}
		</a>
	);
}
