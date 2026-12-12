import {
	daysSinceResponseStart,
	featuredCollaborations,
	nessAndStillaChart,
	popularityWindowWeeks,
	responseReleases,
	responseStart,
} from "../../../timeline/catalog-stat-evidence";
import styles from "./CatalogEvidence.module.css";

type Locale = "en" | "he";

const copy = {
	en: {
		responseTitle: "From event to release",
		responseDescription:
			"Selected tracks tied to the October 7 attacks or the war that followed. Days are counted from {date}.",
		responseMethod:
			"Each release has a day-level date and a source documenting its connection to the event. The archive is curated, so this view shows a selection of responses.",
		popularityTitle: "Ness & Stilla on Spotify Israel",
		popularityDescription: `Spotify streams for ${nessAndStillaChart.length} singles across {weeks} weekly charts, starting with each release week.`,
		popularityMethod:
			"Totals sum the streams recorded on Spotify’s weekly Israel Top 200, as archived by Kworb. The release week can be shorter than seven days.",
		collaborationsTitle: "Artists who recorded together",
		collaborationsDescription: `${featuredCollaborations.length} recordings from the archive bring together artists across languages, scenes, and borders.`,
		recording: "Listen",
		source: "Source",
		chartSource: "Chart history",
		conflictRelease: "Conflict response",
		formatDays: (value: number) => `${value} days`,
		formatFirstPlace: (value: number) => `${value} weeks at #1`,
	},
	he: {
		responseTitle: "מהאירוע ועד יציאת השיר",
		responseDescription:
			"מבחר שירים הקשורים למתקפת שבעה באוקטובר או למלחמה שבאה בעקבותיה. ספירת הימים מתחילה ב־{date}.",
		responseMethod:
			"לכל שיר תאריך יציאה מדויק ומקור שמתעד את הקשר שלו לאירוע. התרשים מציג מבחר תגובות מתוך הארכיון.",
		popularityTitle: "נס וסטילה בספוטיפיי ישראל",
		popularityDescription: `השמעות בספוטיפיי ל־${nessAndStillaChart.length} סינגלים לאורך {weeks} מצעדים שבועיים, החל משבוע היציאה של כל שיר.`,
		popularityMethod:
			"הסכומים כוללים את ההשמעות שנרשמו במצעד 200 השירים השבועי של ספוטיפיי ישראל, לפי ארכיון Kworb. שבוע היציאה עשוי לכלול פחות משבעה ימים.",
		collaborationsTitle: "אמנים שהקליטו יחד",
		collaborationsDescription: `${featuredCollaborations.length} הקלטות מהארכיון שמחברות בין אמנים מעבר לשפות, לקהילות מוזיקליות ולגבולות.`,
		recording: "להאזנה",
		source: "מקור",
		chartSource: "היסטוריית המצעד",
		conflictRelease: "תגובה לסכסוך",
		formatDays: (value: number) => `${value} ימים`,
		formatFirstPlace: (value: number) => `${value} שבועות במקום הראשון`,
	},
};

function formatDate(date: string, lang: Locale) {
	return new Intl.DateTimeFormat(lang === "he" ? "he-IL" : "en-GB", {
		dateStyle: "medium",
		timeZone: "UTC",
	}).format(new Date(date));
}

function EvidenceLinks({
	lang,
	title,
	recording,
	source,
}: {
	lang: Locale;
	title: string;
	recording: string;
	source: string;
}) {
	const t = copy[lang];
	return (
		<div className={styles.links}>
			<a href={recording} aria-label={`${t.recording} · ${title}`}>
				{t.recording}
			</a>
			<a href={source} aria-label={`${t.source} · ${title}`}>
				{t.source}
			</a>
		</div>
	);
}

function EvidenceBar({ value, max }: { value: number; max: number }) {
	return (
		<div className={styles.bar} aria-hidden="true">
			<span style={{ inlineSize: `${(value / max) * 100}%` }} />
		</div>
	);
}

export function ConflictResponse({ lang }: { lang: Locale }) {
	const t = copy[lang];
	const maxDays = Math.max(
		...responseReleases.map(({ date }) => daysSinceResponseStart(date)),
	);
	return (
		<section className={styles.panel} aria-labelledby="response-heading">
			<h2 id="response-heading">{t.responseTitle}</h2>
			<p className={styles.intro}>
				{t.responseDescription.replace(
					"{date}",
					formatDate(responseStart, lang),
				)}
			</p>
			<ol className={styles.rows} aria-labelledby="response-heading">
				{responseReleases.map((release) => {
					const days = daysSinceResponseStart(release.date);
					return (
						<li key={release.recording}>
							<div className={styles.row}>
								<div>
									<h3 dir="auto">{release.title[lang]}</h3>
									<p>{release.artist[lang]}</p>
								</div>
								<div className={styles.value}>
									<strong>{t.formatDays(days)}</strong>
									<time dateTime={release.date}>
										{formatDate(release.date, lang)}
									</time>
								</div>
							</div>
							<EvidenceBar value={days} max={maxDays} />
							<p>{release.description[lang]}</p>
							<EvidenceLinks
								lang={lang}
								title={release.title[lang]}
								recording={release.recording}
								source={release.source}
							/>
						</li>
					);
				})}
			</ol>
			<p className={styles.method}>{t.responseMethod}</p>
		</section>
	);
}

export function Popularity({ lang }: { lang: Locale }) {
	const t = copy[lang];
	const formatNumber = new Intl.NumberFormat(lang);
	const maxStreams = Math.max(
		...nessAndStillaChart.map((song) => song.streams),
	);
	return (
		<section className={styles.panel} aria-labelledby="popularity-heading">
			<h2 id="popularity-heading">{t.popularityTitle}</h2>
			<p className={styles.intro}>
				{t.popularityDescription.replace(
					"{weeks}",
					String(popularityWindowWeeks),
				)}
			</p>
			<ol className={styles.rows} aria-labelledby="popularity-heading">
				{nessAndStillaChart.map((song) => (
					<li
						key={song.trackId}
						className={song.isConflictResponse ? styles.featured : undefined}
					>
						<div className={styles.row}>
							<div>
								<h3>{song.title[lang]}</h3>
								{lang === "en" && (
									<p>
										<bdi lang="he">{song.title.he}</bdi>
									</p>
								)}
							</div>
							<div className={styles.value}>
								<strong>{formatNumber.format(song.streams)}</strong>
								<span>{t.formatFirstPlace(song.numberOneWeeks)}</span>
							</div>
						</div>
						<EvidenceBar value={song.streams} max={maxStreams} />
						<div className={styles.links}>
							<a
								href={`https://open.spotify.com/track/${song.trackId}`}
								aria-label={`${t.recording} · ${song.title[lang]}`}
							>
								{t.recording}
							</a>
							<a
								href={`https://kworb.net/spotify/track/${song.trackId}.html`}
								aria-label={`${t.chartSource} · ${song.title[lang]}`}
							>
								{t.chartSource}
							</a>
							{song.isConflictResponse && <span>{t.conflictRelease}</span>}
						</div>
					</li>
				))}
			</ol>
			<p className={styles.method}>{t.popularityMethod}</p>
		</section>
	);
}

export function Collaborations({ lang }: { lang: Locale }) {
	const t = copy[lang];
	return (
		<section className={styles.panel} aria-labelledby="collaborations-heading">
			<h2 id="collaborations-heading">{t.collaborationsTitle}</h2>
			<p className={styles.intro}>{t.collaborationsDescription}</p>
			<ul className={styles.collaborations}>
				{featuredCollaborations.map((item) => (
					<li key={item.recording}>
						<time dateTime={String(item.year)}>{item.year}</time>
						<h3 dir="auto">{item.title[lang]}</h3>
						<ul className={styles.artists}>
							{item.artists.map((artist) => (
								<li key={artist.en}>
									<bdi>{artist[lang]}</bdi>
								</li>
							))}
						</ul>
						<p>{item.description[lang]}</p>
						<EvidenceLinks
							lang={lang}
							title={item.title[lang]}
							recording={item.recording}
							source={item.source}
						/>
					</li>
				))}
			</ul>
		</section>
	);
}
