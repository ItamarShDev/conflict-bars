import Image from "next/image";
import { ArchiveIcon } from "./ArchiveIcon";
import type { HelpModalStats } from "./HelpModal";
import type { translations } from "./translations";

type PassItOnCopy = (typeof translations)["en"]["passItOn"];

export function PassItOnHero({
	stats,
	eventCount,
	copy,
	onRandom,
}: {
	stats: HelpModalStats;
	eventCount: number;
	copy: PassItOnCopy;
	onRandom: () => void;
}) {
	const range =
		stats.startYear !== null && stats.endYear !== null
			? `${stats.startYear}–${stats.endYear}`
			: copy.noDateRange;
	const metrics = [
		{ icon: "record", value: stats.songCount, label: copy.trackMany },
		{ icon: "mic", value: stats.artistCount, label: copy.artists },
		{ icon: "history", value: eventCount, label: copy.events },
		{ icon: "calendar", value: range, label: copy.years },
	] as const;

	return (
		<section className="pass-it-on-hero" aria-labelledby="pass-it-on-title">
			<div className="archive-cover">
				<div className="archive-heading">
					<p className="archive-kicker">{copy.archive}</p>
					<h1 id="pass-it-on-title" className="pass-it-on-title">
						{copy.titleLead} <span>{copy.titleEmphasis}</span>
					</h1>
				</div>
				<Image
					className="archive-art"
					src="/pass-it-on/mixtape.webp"
					alt={copy.cassetteAlt}
					width={1536}
					height={1024}
					sizes="(max-width: 760px) 100vw, (min-width: 1550px) 850px, 57vw"
					preload
				/>
				<div className="archive-intro">
					<p>{copy.subtitle}</p>
					<div className="archive-actions">
						<a href="#pass-it-on-chronology">
							{copy.explore}
							<ArchiveIcon name="down" />
						</a>
						{stats.songCount > 0 && (
							<button type="button" onClick={onRandom}>
								<ArchiveIcon name="shuffle" />
								{copy.random}
							</button>
						)}
					</div>
				</div>
			</div>
			<dl className="archive-metrics">
				{metrics.map(({ icon, value, label }) => (
					<div key={icon}>
						<dt>
							<ArchiveIcon name={icon} />
							{label}
						</dt>
						<dd>
							<bdi>{value}</bdi>
						</dd>
					</div>
				))}
			</dl>
		</section>
	);
}
