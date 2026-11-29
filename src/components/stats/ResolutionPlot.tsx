import {
	type ConflictBand,
	LEANING_COLORS,
	LEANINGS,
	type Leaning,
} from "@/components/bubble/chart-data";
import type {
	ResolutionCell,
	ResolutionChartData,
} from "./solution-chart-data";

function titleFor(cell: ResolutionCell, labels: Record<Leaning, string>) {
	const names = cell.positive
		.slice(0, 8)
		.map((match) => `${match.song.artist} — ${match.song.name}`)
		.join("\n");
	return `${cell.year} · ${labels[cell.leaning]} · ${cell.positive.length}/${cell.total}\n${names}`;
}

interface ResolutionPlotProps {
	data: ResolutionChartData;
	bands: ConflictBand[];
	labels: Record<Leaning, string>;
	title: string;
	orientation: "vertical" | "horizontal";
}

export function ResolutionPlot({
	data,
	bands,
	labels,
	title,
	orientation,
}: ResolutionPlotProps) {
	const horizontal = orientation === "horizontal";
	const timeStart = horizontal ? 82 : 54;
	const timeStep = horizontal ? 32 : 27;
	const timeEnd = timeStart + data.years.length * timeStep;
	const laneStart = horizontal ? 12 : 62;
	const laneStep = 64;
	const laneEnd = laneStart + LEANINGS.length * laneStep;
	const spine = horizontal ? laneEnd : laneStart - 18;
	const width = horizontal ? timeEnd + 16 : laneEnd + 18;
	const height = horizontal ? laneEnd + 28 : timeEnd + 28;
	const minYear = data.years[0];
	const maxYear = data.years[data.years.length - 1];
	const yearBoundary = (year: number) =>
		timeStart + (year - minYear) * timeStep;
	const yearCenter = (year: number) => yearBoundary(year) + timeStep / 2;
	const laneCenter = (index: number) => laneStart + (index + 0.5) * laneStep;
	const point = (time: number, lane: number) =>
		horizontal ? { x: time, y: lane } : { x: lane, y: time };
	const line = (time1: number, lane1: number, time2: number, lane2: number) => {
		const start = point(time1, lane1);
		const end = point(time2, lane2);
		return { x1: start.x, y1: start.y, x2: end.x, y2: end.y };
	};
	const radius = (count: number) =>
		count === 0 ? 0 : 4.5 + Math.sqrt(count / data.maxPositive) * 5.5;

	return (
		<svg
			viewBox={`0 0 ${width} ${height}`}
			role="img"
			aria-label={title}
			className={`resolution-chart-svg resolution-chart-svg-${orientation}`}
		>
			{bands.map((band) => {
				if (band.end < minYear || band.start > maxYear || !data.years.length) {
					return null;
				}
				const start = Math.max(yearBoundary(band.start), timeStart - 4);
				const end = Math.min(yearBoundary(band.end + 1), timeEnd);
				const duration = Math.max(4, end - start);
				const crossStart = horizontal ? laneStart : laneStart - 7;
				const crossSize = horizontal
					? laneEnd - laneStart
					: width - laneStart - 14;
				return (
					<rect
						key={`${band.start}-${band.title}`}
						{...point(start, crossStart)}
						width={horizontal ? duration : crossSize}
						height={horizontal ? crossSize : duration}
						className="resolution-conflict-band"
					>
						<title>{band.title}</title>
					</rect>
				);
			})}

			<line
				{...line(timeStart - 10, spine, timeEnd, spine)}
				className="resolution-time-spine"
			/>

			{data.years.map((year) => {
				const time = yearCenter(year);
				const decade = year % 10 === 0;
				const showLabel =
					!horizontal ||
					data.years.length <= 20 ||
					year === minYear ||
					year === maxYear ||
					(year % 2 === 0 && year - minYear > 1 && maxYear - year > 1);
				const dot = point(time, spine);
				return (
					<g key={year}>
						{(decade || year === minYear) && (
							<line
								{...line(
									yearBoundary(year),
									horizontal ? laneStart : laneStart - 7,
									yearBoundary(year),
									horizontal ? laneEnd : width - 10,
								)}
								className="resolution-grid strong"
							/>
						)}
						<circle
							cx={dot.x}
							cy={dot.y}
							r={decade ? 3.2 : 2}
							className={
								decade ? "resolution-time-dot decade" : "resolution-time-dot"
							}
						/>
						{showLabel && (
							<text
								x={horizontal ? dot.x : dot.x - 8}
								y={horizontal ? dot.y + 19 : dot.y + 3.5}
								textAnchor={horizontal ? "middle" : "end"}
								className={
									decade
										? "resolution-year-label decade"
										: "resolution-year-label"
								}
							>
								{year}
							</text>
						)}
					</g>
				);
			})}

			{LEANINGS.map((leaning, index) => {
				const lane = laneCenter(index);
				const thread = data.cells
					.map((row) => row[index])
					.filter((cell) => cell.positive.length > 0)
					.map(({ year }) => {
						const { x, y } = point(yearCenter(year), lane);
						return `${x},${y}`;
					})
					.join(" ");
				return (
					<g key={leaning}>
						<line
							{...line(timeStart - 4, lane, timeEnd, lane)}
							className="resolution-lane-line"
						/>
						<text
							{...point(horizontal ? timeStart - 12 : 24, lane)}
							textAnchor={horizontal ? "end" : "middle"}
							dominantBaseline={horizontal ? "middle" : undefined}
							className="resolution-row-label"
						>
							{labels[leaning]}
						</text>
						<polyline
							points={thread}
							className="resolution-positive-thread"
							style={{ color: LEANING_COLORS[leaning] }}
						/>
					</g>
				);
			})}

			{data.cells.flatMap((rowCells) =>
				rowCells.map((cell, laneIndex) => {
					const { x, y } = point(yearCenter(cell.year), laneCenter(laneIndex));
					const outer = radius(cell.positive.length);
					return (
						<g
							key={`${cell.year}-${cell.leaning}`}
							style={{ color: LEANING_COLORS[cell.leaning] }}
						>
							<title>{titleFor(cell, labels)}</title>
							{outer > 0 && (
								<circle
									cx={x}
									cy={y}
									r={outer}
									className="resolution-positive-bubble"
									fill={LEANING_COLORS[cell.leaning]}
								/>
							)}
							{cell.explicit.length > 0 && (
								<circle
									cx={x}
									cy={y}
									r={outer * 0.48}
									className="resolution-explicit-bubble"
									fill={LEANING_COLORS[cell.leaning]}
								/>
							)}
							{cell.positive.length > 0 && (
								<text
									x={x}
									y={y + 3.5}
									textAnchor="middle"
									className="resolution-count"
								>
									{cell.positive.length}
								</text>
							)}
							{cell.opposed.length > 0 && (
								<circle
									cx={x + 10}
									cy={y - 8}
									r="2.7"
									className="resolution-opposed-dot"
								/>
							)}
						</g>
					);
				}),
			)}
		</svg>
	);
}
