import type { ConflictBand } from "@/components/bubble/chart-data";
import { translations } from "@/components/timeline/translations";
import type { FileSongList } from "../../../timeline/types";
import { ResolutionPlot } from "./ResolutionPlot";
import { buildResolutionChartData } from "./solution-chart-data";

interface SolutionShiftChartProps {
	songs: FileSongList;
	lang: "en" | "he";
	bands: ConflictBand[];
}

export function SolutionShiftChart({
	songs,
	lang,
	bands,
}: SolutionShiftChartProps) {
	const t = translations[lang] as (typeof translations)["en"];
	const data = buildResolutionChartData(songs);
	const plotProps = {
		data,
		bands,
		labels: t.filters.leaning,
		title: t.stats.resolutionChartTitle,
	};
	const percent = Math.round((data.totals.positive / data.totals.songs) * 100);

	return (
		<section
			className="resolution-chart"
			aria-labelledby="resolution-chart-title"
		>
			<div className="resolution-chart-summary">
				<div>
					<strong>{data.totals.positive}</strong>
					<span>{t.stats.resolutionPositiveLabel}</span>
				</div>
				<div>
					<strong>{data.totals.explicit}</strong>
					<span>{t.stats.explicitTwoStateLabel}</span>
				</div>
				<div>
					<strong>{percent}%</strong>
					<span>{t.stats.shareLabel}</span>
				</div>
			</div>

			<h2 id="resolution-chart-title" className="resolution-chart-title">
				{t.stats.resolutionChartTitle}
			</h2>
			<p className="resolution-chart-description">
				{t.stats.resolutionChartDescription}
			</p>

			<div className="resolution-chart-scroll" dir="ltr">
				<ResolutionPlot {...plotProps} orientation="vertical" />
				<ResolutionPlot {...plotProps} orientation="horizontal" />
			</div>

			<div className="resolution-chart-legend">
				<span>
					<i className="legend-outer" />
					{t.stats.legendPositive}
				</span>
				<span>
					<i className="legend-inner" />
					{t.stats.legendExplicit}
				</span>
				<span>
					<i className="legend-dot" />
					{t.stats.legendOpposed}
				</span>
			</div>
			<p className="resolution-method-note">
				{t.stats.methodNote
					.replace("{{full}}", String(data.basisCounts.full_lyrics))
					.replace("{{partial}}", String(data.basisCounts.partial_lyrics))
					.replace("{{excerpt}}", String(data.basisCounts.catalog_excerpt))
					.replace("{{unavailable}}", String(data.basisCounts.unavailable))}
			</p>
		</section>
	);
}
