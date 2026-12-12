import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { PassItOnHero } from "./PassItOnHero";
import { translations } from "./translations";

describe("Archive cover", () => {
	it.each(["en", "he"] as const)(
		"shows the localized catalog and timeline entry points in %s",
		(lang) => {
			const copy = translations[lang].passItOn;
			const html = renderToStaticMarkup(
				<PassItOnHero
					stats={{
						songCount: 7,
						artistCount: 5,
						startYear: 2000,
						endYear: 2021,
					}}
					eventCount={4}
					copy={copy}
					onRandom={() => {}}
				/>,
			);
			expect(html).toContain(copy.titleLead);
			expect(html).toContain(copy.titleEmphasis);
			expect(html).toContain(copy.cassetteAlt);
			expect(html).toContain('href="#pass-it-on-chronology"');
			expect(html).toContain(copy.random);
			for (const value of [7, 5, 4, "2000–2021"])
				expect(html).toContain(`<bdi>${value}</bdi>`);
		},
	);
	it("omits shuffle when the archive has only events", () => {
		const copy = translations.en.passItOn;
		const html = renderToStaticMarkup(
			<PassItOnHero
				stats={{ songCount: 0, artistCount: 0, startYear: null, endYear: null }}
				eventCount={2}
				copy={copy}
				onRandom={() => {}}
			/>,
		);
		expect(html).not.toContain(copy.random);
		expect(html).toContain(copy.noDateRange);
	});
});
