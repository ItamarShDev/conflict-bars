import { describe, expect, it } from "vitest";
import { loadFileSongs } from "@/utils/file-songs";
import { solutionAspirationAnnotations } from "../../../timeline/solution-aspiration";
import { buildResolutionChartData, solutionKey } from "./solution-chart-data";

describe("buildResolutionChartData", () => {
	it("matches every catalog song to its annotation", () => {
		const songs = loadFileSongs();
		const data = buildResolutionChartData(songs);

		expect(data.totals.songs).toBe(songs.length);
		expect(data.totals.songs).toBe(
			Object.keys(solutionAspirationAnnotations).length,
		);
		expect(
			data.basisCounts.full_lyrics +
				data.basisCounts.partial_lyrics +
				data.basisCounts.catalog_excerpt +
				data.basisCounts.unavailable,
		).toBe(data.totals.songs);
	});

	it("keeps an undocumentable lyric out of the evidence counts", () => {
		const data = buildResolutionChartData(loadFileSongs());
		const match = data.matches.find(
			({ song }) =>
				solutionKey(song) ===
				"tamer nafar (תאמר נפאר)::rock it like a palestinian",
		);

		expect(match).toMatchObject({
			year: 2025,
			song: {
				published_date: "2025-11-26",
				collaborators: ["Rasha Nahas", "Nasir Al Bashir"],
			},
			annotation: {
				category: "insufficient_evidence",
				evidenceBasis: "unavailable",
				evidence: "",
			},
		});
		expect(match?.song.lyric_sample).toBeUndefined();
		expect(data.basisCounts.unavailable).toBeGreaterThan(0);
	});

	it("keeps explicit two-state songs inside the broader positive count", () => {
		const data = buildResolutionChartData(loadFileSongs());

		expect(data.totals.explicit).toBeGreaterThan(0);
		expect(data.totals.positive).toBeGreaterThan(data.totals.explicit);
		expect(
			data.cells
				.flat()
				.every((cell) => cell.explicit.length <= cell.positive.length),
		).toBe(true);
	});

	it("uses the same normalized key shape as the generation script", () => {
		expect(
			solutionKey({
				artist: "Hadag Nahash (הדג נחש)",
				name: "מספרים (Misparim / Numbers)",
			}),
		).toBe("hadag nahash (הדג נחש)::מספרים (misparim / numbers)");
	});
});
