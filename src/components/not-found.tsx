import { DocsFooter, DocsLink, DocsPage, DocsPageHeader } from "@voila.dev/ui-platform/docs";

import { useLocale } from "#/components/locale-context";
import { localizedPath } from "#/i18n/locales";
import { siteMessages } from "#/i18n/messages";

/** The page an unknown address gets, inside the docs frame and its banner. */
export function NotFound() {
	const locale = useLocale();
	const { notFound } = siteMessages[locale];
	return (
		<DocsPage>
			<DocsPageHeader trail={["404"]} title={notFound.title} description={notFound.description} />
			<p className="docs-prose">
				<DocsLink href={localizedPath(locale, "/")}>{notFound.backHome}</DocsLink>
			</p>
			<DocsFooter />
		</DocsPage>
	);
}
