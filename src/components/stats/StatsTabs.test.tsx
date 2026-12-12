import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import StatsPage from "@/app/[lang]/stats/[[...tab]]/page";
import { statsHref, statsTabs } from "./stats-routes";

vi.mock("./CatalogEvidence.module.css", () => ({ default: {} }));

describe("scrollable statistics", () => {
	it.each(["en", "he"] as const)(
		"renders all five destinations on a direct %s link with the selected locale switch",
		async (lang) => {
			const params = Promise.resolve({ lang, tab: ["popularity"] });
			const html = renderToStaticMarkup(await StatsPage({ params }));
			for (const tab of statsTabs) {
				expect(html).toContain(`href="${statsHref(lang, tab)}"`);
				expect(html).toContain(`aria-controls="stats-${tab}"`);
				expect(html).toContain(`id="stats-${tab}"`);
			}
			expect(html.match(/aria-current="location"/g)).toHaveLength(1);
			expect(html).toMatch(
				/aria-controls="stats-popularity"[^>]*aria-current="location"/,
			);
			const other = lang === "en" ? "he" : "en";
			expect(html).toContain(`href="${statsHref(other, "popularity")}"`);
		},
	);
});
