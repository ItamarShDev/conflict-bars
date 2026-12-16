import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BubbleChart } from "@/components/bubble/BubbleChart";
import { getConflictBands } from "@/components/bubble/conflict-bands";
import {
	Collaborations,
	ConflictResponse,
	Popularity,
} from "@/components/stats/CatalogEvidence";
import { SolutionShiftChart } from "@/components/stats/SolutionShiftChart";
import { StatsTabs } from "@/components/stats/StatsTabs";
import { parseStatsTab, statsHref } from "@/components/stats/stats-routes";
import { translations } from "@/components/timeline/translations";
import { loadFileSongs } from "@/utils/file-songs";
import { requireLocale } from "@/utils/locale";
import { getCatalogStats } from "@/utils/timeline";
import { socialImage } from "../../social-image";

export async function generateMetadata({
	params,
}: {
	params: Promise<{ lang: string; tab?: string[] }>;
}): Promise<Metadata> {
	const { lang, tab: tabSegments } = await params;
	requireLocale(lang);
	const tab = parseStatsTab(tabSegments);
	if (!tab) notFound();
	const t = translations[lang];
	const images = [socialImage(lang)];
	const title = `${tab === "resolution" ? t.stats.title : t.stats.tabs[tab]} - ${t.title}`;
	const canonical = `https://www.conflictbars.org${statsHref(lang, tab)}`;

	return {
		title,
		description: t.stats.description,
		alternates: { canonical },
		openGraph: {
			images,
			type: "website",
			siteName: t.title,
			title,
			description: t.stats.description,
			url: canonical,
			locale: lang === "he" ? "he_IL" : "en_US",
		},
		twitter: {
			images,
			card: "summary_large_image",
			title,
			description: t.stats.description,
		},
	};
}

export default async function StatsPage({
	params,
}: {
	params: Promise<{ lang: string; tab?: string[] }>;
}) {
	const { lang, tab: tabSegments } = await params;
	requireLocale(lang);
	const tab = parseStatsTab(tabSegments);
	if (!tab) notFound();

	const songs = loadFileSongs();
	const bands = getConflictBands(undefined, lang);

	return (
		<StatsTabs
			lang={lang}
			initialTab={tab}
			stats={getCatalogStats(songs)}
			panels={{
				resolution: (
					<SolutionShiftChart songs={songs} lang={lang} bands={bands} />
				),
				leaning: <BubbleChart songs={songs} lang={lang} bands={bands} />,
				response: <ConflictResponse lang={lang} />,
				popularity: <Popularity lang={lang} />,
				collaborations: <Collaborations lang={lang} />,
			}}
		/>
	);
}
