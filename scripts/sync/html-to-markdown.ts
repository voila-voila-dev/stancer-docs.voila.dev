import { parseHTML } from "linkedom";
import TurndownService from "turndown";
import { gfm } from "turndown-plugin-gfm";

/** Elements of a VitePress page that are chrome, not content. */
const CHROME_SELECTORS = [
	"a.header-anchor",
	"button.copy",
	"span.lang",
	".vp-code-group .tabs",
	// The tab buttons of a code group: each panel keeps its fenced language.
	'[role="tablist"]',
	// The 📋 copy buttons in front of status codes and test card numbers.
	".element > .button",
	// "Note", "INFO": the container rule writes the container's kind instead.
	".custom-block-title",
	"script",
	"style",
];

function converter(): TurndownService {
	const service = new TurndownService({
		headingStyle: "atx",
		codeBlockStyle: "fenced",
		bulletListMarker: "-",
	});
	service.use(gfm);
	// VitePress wraps code in `<div class="language-ts"><pre><code>`: keep the language on the fence.
	service.addRule("vitepress-code", {
		filter: (node) =>
			node.nodeName === "DIV" &&
			/\blanguage-/u.test(node.getAttribute("class") ?? "") &&
			node.querySelector("pre") !== null,
		replacement: (_content, node) => {
			const element = node as HTMLElement;
			const language =
				/\blanguage-([\w-]+)/u.exec(element.getAttribute("class") ?? "")?.[1] ?? "";
			const code = element.querySelector("pre")?.textContent ?? "";
			return `\n\n\`\`\`${language}\n${code.replace(/\n$/u, "")}\n\`\`\`\n\n`;
		},
	});
	// `::: tip` containers become a labelled quote, so the label survives.
	service.addRule("vitepress-container", {
		filter: (node) =>
			node.nodeName === "DIV" &&
			/\bcustom-block\b/u.test(node.getAttribute("class") ?? ""),
		replacement: (content, node) => {
			const kind =
				/\b(tip|info|warning|danger|details)\b/u.exec(
					(node as HTMLElement).getAttribute("class") ?? "",
				)?.[1] ?? "note";
			const body = content
				.trim()
				.split("\n")
				.map((line) => `> ${line}`)
				.join("\n");
			return `\n\n> **[${kind}]**\n${body}\n\n`;
		},
	});
	return service;
}

const service = converter();

/** The Markdown of a VitePress page's article, or `undefined` when the page has none. */
export function articleMarkdown(html: string): string | undefined {
	const { document } = parseHTML(html);
	const article = document.querySelector(".vp-doc");
	if (!article) {
		return undefined;
	}
	for (const selector of CHROME_SELECTORS) {
		for (const element of article.querySelectorAll(selector)) {
			element.remove();
		}
	}
	return `${service
		// A string, not the node: turndown's own DOM has `table.rows`, linkedom's does not.
		.turndown(article.innerHTML)
		.replace(/\u200b/gu, "")
		.replace(/\n{3,}/gu, "\n\n")
		.trim()}\n`;
}
