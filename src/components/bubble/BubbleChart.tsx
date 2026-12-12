import { translations } from "@/components/timeline/translations";
import type { FileSongList } from "../../../timeline/types";
import {
	buildChartData,
	type ConflictBand,
	LEANING_COLORS,
	LEANINGS,
	type Leaning,
} from "./chart-data";
import DivergingColumns from "./DivergingColumns";
import DivergingRows from "./DivergingRows";

interface BubbleChartProps {
	songs: FileSongList;
	lang: "en" | "he";
	bands: ConflictBand[];
}

export function BubbleChart({ songs, lang, bands }: BubbleChartProps) {
	const t = translations[lang];
	const labels = t.filters.leaning as Record<Leaning, string>;
	const data = buildChartData(songs);

	if (!data) {
		return (
			<div className="pass-it-on-chart pass-it-on-chart-empty">
				<p className="pass-it-on-chart-empty-message">{t.search.noResults}</p>
			</div>
		);
	}

	const chartProps = {
		data,
		bands,
		labels,
		ariaLabel: `${t.bubble.subtitle}: ${data.minYear}-${data.maxYear}`,
	};

	return (
		<div className="pass-it-on-chart">
			<h2>{t.bubble.title}</h2>
			<p>{t.bubble.description}</p>
			<ul className="pass-it-on-chart-stats" aria-label={t.bubble.title}>
				{LEANINGS.map((leaning) => (
					<li
						key={leaning}
						className="pass-it-on-chart-stat"
						data-leaning={leaning}
					>
						<span
							className="pass-it-on-chart-stat-count"
							style={{ color: LEANING_COLORS[leaning] }}
						>
							{data.totals[leaning]}
						</span>
						<span className="pass-it-on-chart-stat-label">
							{labels[leaning]}
						</span>
					</li>
				))}
			</ul>

			<div className="pass-it-on-chart-plot">
				<div dir="ltr" className="leaning-rows">
					<DivergingRows {...chartProps} />
				</div>
				<div dir="ltr" className="leaning-columns">
					<DivergingColumns {...chartProps} />
				</div>
			</div>
		</div>
	);
}
