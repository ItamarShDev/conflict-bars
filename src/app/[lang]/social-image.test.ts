import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { describe, expect, it, vi } from "vitest";
import { translations } from "@/components/timeline/translations";
import { generateMetadata as timelineMetadata } from "./layout";
import { generateMetadata as statsMetadata } from "./stats/[[...tab]]/page";

vi.mock("@/components/stats/CatalogEvidence.module.css", () => ({
	default: {},
}));

describe("social images", () => {
	it.each(["he", "en"] as const)(
		"shares the %s mixtape cover on the timeline and stats pages",
		async (lang) => {
			const path = `/pass-it-on/cover-${lang}.png`;
			const png = await readFile(join(process.cwd(), "public", path));
			// The PNG header stores the width and height as big-endian integers.
			expect(png.toString("ascii", 1, 4)).toBe("PNG");
			expect(png.readUInt32BE(16)).toBe(1200);
			expect(png.readUInt32BE(20)).toBe(630);

			for (const generateMetadata of [timelineMetadata, statsMetadata]) {
				const metadata = await generateMetadata({
					params: Promise.resolve({ lang }),
				});
				expect(metadata.openGraph?.images).toEqual([
					{
						url: lang === "he" ? `${path}?v=2` : path,
						type: "image/png",
						width: 1200,
						height: 630,
						alt: translations[lang].passItOn.cassetteAlt,
					},
				]);
				expect(metadata.twitter?.images).toEqual(metadata.openGraph?.images);
			}
		},
	);
});
