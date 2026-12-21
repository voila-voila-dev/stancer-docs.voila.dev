import {
	ArrowSquareOutIcon,
	ArrowUUpLeftIcon,
	ArrowsClockwiseIcon,
	BankIcon,
	BellRingingIcon,
	BookOpenIcon,
	BrowserIcon,
	CodeIcon,
	CreditCardIcon,
	FlaskIcon,
	FlowArrowIcon,
	HandCoinsIcon,
	HourglassMediumIcon,
	KeyIcon,
	ProhibitIcon,
	RocketLaunchIcon,
	ScalesIcon,
	ShieldCheckIcon,
	SignpostIcon,
	TranslateIcon,
	VaultIcon,
	WarningCircleIcon,
} from "@phosphor-icons/react";
import { useNavigate } from "@tanstack/react-router";
import { DocsFrame, DocsProvider } from "@voila.dev/ui-platform/docs";
import type { ReactNode } from "react";

import { Brand } from "#/components/brand";
import { LanguageSwitch } from "#/components/language-switch";
import { LocaleProvider } from "#/components/locale-context";
import { RouterLink, routeOf } from "#/components/router-link";
import { SiteFooter } from "#/components/site-footer";
import { UnofficialBanner } from "#/components/unofficial-banner";
import { useDocsNavigation } from "#/components/use-docs-navigation";
import { otherLocaleOf, translationHref } from "#/docs/translation";
import { docsMessages } from "#/i18n/docs-messages";
import { siteMessages } from "#/i18n/messages";
import {
	AUDIENCE_STORAGE_KEY,
	OFFICIAL_DOCS_URL,
	STANCER_SUPPORT_URL,
	THEME_STORAGE_KEY,
} from "#/site/config";

/** The glyphs the sidebar and the MDX cards name. */
const docsIcons = {
	bank: BankIcon,
	bell: BellRingingIcon,
	book: BookOpenIcon,
	browser: BrowserIcon,
	card: CreditCardIcon,
	code: CodeIcon,
	declined: ProhibitIcon,
	dispute: ScalesIcon,
	flask: FlaskIcon,
	flow: FlowArrowIcon,
	hourglass: HourglassMediumIcon,
	key: KeyIcon,
	launch: RocketLaunchIcon,
	payout: HandCoinsIcon,
	refund: ArrowUUpLeftIcon,
	repeat: ArrowsClockwiseIcon,
	saved: VaultIcon,
	shield: ShieldCheckIcon,
	signpost: SignpostIcon,
	warning: WarningCircleIcon,
};

/** The frame of every page: the banner, the generator's header and sidebar, the site's words and footer. */
export function DocsLayout({ children }: { children: ReactNode }) {
	const { locale, ...navigation } = useDocsNavigation();
	const routerNavigate = useNavigate();
	const messages = siteMessages[locale];

	function navigate(href: string) {
		void routerNavigate(routeOf(href));
	}

	async function loadSearchIndex() {
		const { searchIndex, searchSuggestions, searchSynonyms } = await import(
			"#/docs/search-index"
		);
		return {
			entries: searchIndex[locale],
			suggestions: searchSuggestions[locale],
			synonyms: searchSynonyms[locale],
		};
	}

	const otherLocale = otherLocaleOf(locale);

	return (
		<LocaleProvider locale={locale}>
			<UnofficialBanner locale={locale} />
			<DocsProvider
				Link={RouterLink}
				navigate={navigate}
				messages={docsMessages[locale]}
				icons={docsIcons}
				navigation={navigation}
				footer={<SiteFooter locale={locale} />}
				support={{ href: STANCER_SUPPORT_URL, label: messages.stillStuckLink }}
				audienceStorageKey={AUDIENCE_STORAGE_KEY}
				constants={{}}
			>
				<DocsFrame
					themeStorageKey={THEME_STORAGE_KEY}
					loadSearchIndex={loadSearchIndex}
					brand={<Brand locale={locale} />}
					actions={
						<>
							<LanguageSwitch locale={locale} pathname={navigation.pathname} />
							<a
								href={OFFICIAL_DOCS_URL}
								className="inline-flex h-8 items-center gap-1.5 rounded-lg px-2.5 font-medium text-foreground/80 text-sm hover:bg-foreground/5 hover:text-foreground"
							>
								{messages.officialDocsLink}
								<ArrowSquareOutIcon className="size-3.5" aria-hidden />
							</a>
						</>
					}
					menuLinks={[
						{
							href: translationHref(navigation.pathname, otherLocale),
							title: siteMessages[locale].languageSwitch.label,
							icon: TranslateIcon,
						},
						{
							href: OFFICIAL_DOCS_URL,
							title: messages.officialDocsLink,
							icon: ArrowSquareOutIcon,
						},
					]}
				>
					{children}
				</DocsFrame>
			</DocsProvider>
		</LocaleProvider>
	);
}
