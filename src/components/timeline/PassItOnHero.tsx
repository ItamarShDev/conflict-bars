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
						<span>{copy.titleLead}</span> <span>{copy.titleEmphasis}</span>
					</h1>
				</div>
				<div className="archive-art">
					<Image
						src="/pass-it-on/skyline.webp"
						alt={copy.cassetteAlt}
						width={1536}
						height={1024}
						sizes="(max-width: 760px) 100vw, (min-width: 1550px) 850px, 57vw"
						preload
					/>
					<div className="archive-tape-sleeve" dir="ltr" aria-hidden="true">
						<div className="archive-tape">
							<Image
								src="/pass-it-on/cassette.webp"
								alt=""
								width={980}
								height={624}
								sizes="(max-width: 760px) 64vw, (min-width: 1550px) 540px, 36vw"
								preload
							/>
							<span className="archive-hub" />
							<span className="archive-hub" />
						</div>
					</div>
					<svg
						className="archive-sparks"
						aria-hidden="true"
						viewBox="0 0 1536 1024"
					>
						<path pathLength="1" d="M297 301l-81-46m110 20-42-88m83 78 4-55" />
						<path pathLength="1" d="M1162 174l37-74m12 91 94-63m-68 106 90-7" />
						<path pathLength="1" d="M487 850l-34 75m-14-90-90 53m189-29 5 41" />
					</svg>
				</div>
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
			<svg
				className="archive-ribbon"
				aria-hidden="true"
				viewBox="0 0 1440 112"
				preserveAspectRatio="none"
			>
				<defs>
					<path
						id="tape-loop"
						pathLength="1"
						d="M-40 24C158 16 320 103 475 90S673 11 598 12C482 14 536 108 851 71S1120 16 1220 31S1362 90 1480 79"
					/>
					<linearGradient id="oxide">
						<stop stopColor="#251d19" />
						<stop offset=".19" stopColor="#9d7962" />
						<stop offset=".37" stopColor="#271d17" />
						<stop offset=".405" stopColor="#e5c7a2" />
						<stop offset=".45" stopColor="#584538" />
						<stop offset=".67" stopColor="#261b16" />
						<stop offset=".84" stopColor="#a78b72" />
						<stop offset="1" stopColor="#221917" />
					</linearGradient>
				</defs>
				<use href="#tape-loop" stroke="#181311" strokeWidth="23" />
				<use href="#tape-loop" stroke="url(#oxide)" strokeWidth="19" />
				<use href="#tape-loop" stroke="#0d0b09" strokeWidth="13" opacity=".7" />
				<use
					href="#tape-loop"
					className="archive-ribbon-trace"
					strokeWidth="4"
				/>
			</svg>
		</section>
	);
}
