export const statsTabs = [
	"resolution",
	"leaning",
	"response",
	"popularity",
	"collaborations",
] as const;

export type StatsTab = (typeof statsTabs)[number];

export function parseStatsTab(segments: string[] | undefined) {
	if (!segments?.length) return "resolution";
	if (segments.length !== 1) return undefined;
	return statsTabs.find((tab) => tab === segments[0]);
}

export function statsHref(lang: "en" | "he", tab: StatsTab) {
	const localePrefix = lang === "he" ? "" : "/en";
	return `${localePrefix}/stats${tab === "resolution" ? "" : `/${tab}`}`;
}
