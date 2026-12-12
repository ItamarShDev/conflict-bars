import { type ReactNode, useState } from "react";
import { SongFormDialog } from "@/components/SubmitSongModal";
import { ArchiveIcon } from "@/components/timeline/ArchiveIcon";
import { FullLyricsDialog } from "@/components/timeline/FullLyricsDialog";
import { translations } from "@/components/timeline/translations";
import type { FileSong } from "../../../timeline/types";

export type SongTranslations = {
	lyrics: string;
	info: string;
	youtube: string;
};

interface SongTimelineEntryProps {
	song: FileSong | Record<string, unknown>;
	lang: "en" | "he";
	leaning: "left" | "right" | "center" | "unknown";
	className?: string;
	showMarginTop?: boolean;
	variant?: "full" | "compact";
	highlightTerm?: string;
	hideHeader?: boolean;
}

const LEANING_BORDER: Record<"left" | "right" | "center" | "unknown", string> =
	{
		left: "leaning-left",
		right: "leaning-right",
		center: "leaning-center",
		unknown: "leaning-unknown",
	};

function getLyricExcerpts(sample: FileSong["lyric_sample"], lang: "he" | "en") {
	if (!sample) return [];

	const labels = translations[lang].lyricExcerpt;
	const original = sample.original_language;
	const ar = { lang: "ar", text: sample.arabic, label: labels.original };
	const he = { lang: "he", text: sample.hebrew, label: labels.hebrew };
	const en = {
		lang: "en",
		text: sample.english_translation,
		label: labels.english,
	};

	if (original) {
		const first = { ar, he, en }[original];
		return [
			{ ...first, label: labels.original },
			...[he, en].filter((line) => line.lang !== original),
		].filter((line) => line.text?.trim());
	}

	// Older records show one localized sample, preceded by Arabic when available.
	const preferred = lang === "he" ? [he, en] : [en, he];
	const localized = preferred.find((line) => line.text?.trim());
	if (ar.text?.trim()) {
		return localized && localized.text !== ar.text ? [ar, localized] : [ar];
	}
	return localized ? [{ ...localized, label: labels.excerpt }] : [];
}

export function SongEntry({
	song,
	lang,
	leaning,
	className,
	showMarginTop = true,
	variant = "full",
	highlightTerm,
	hideHeader = false,
}: SongTimelineEntryProps) {
	const [isEditModalOpen, setIsEditModalOpen] = useState(false);
	const [isLyricsOpen, setIsLyricsOpen] = useState(false);
	const t = translations[lang];

	const songObj = song as FileSong;
	const isSongObject = typeof song === "object" && song !== null;
	const hasSongIdentity =
		isSongObject &&
		"name" in songObj &&
		"artist" in songObj &&
		!!songObj.name &&
		!!songObj.artist;
	const isCompact = variant === "compact";
	const hasFullLyrics =
		hasSongIdentity &&
		Boolean(
			songObj.full_lyrics?.hebrew?.trim() ||
				songObj.full_lyrics?.english_translation?.trim(),
		);
	const lyricsLink = hasSongIdentity
		? songObj.links?.lyrics?.trim()
		: undefined;
	const lyricSample =
		isSongObject && !isCompact && "lyric_sample" in songObj
			? songObj.lyric_sample
			: undefined;
	const songContext =
		isSongObject && !isCompact && "context" in songObj
			? songObj.context
			: undefined;
	const links =
		isSongObject && !isCompact && "links" in songObj
			? songObj.links
			: undefined;

	const containerClasses = [
		"boombox-song-card glass-card relative w-full min-w-0 text-(--color-song-foreground)",
		LEANING_BORDER[leaning],
		isCompact ? "" : "tape",
		showMarginTop ? "mt-3 sm:mt-4" : "",
		isCompact ? "p-3 space-y-2" : "p-4 sm:p-5 space-y-3 sm:space-y-4",
		className ?? "",
	]
		.filter(Boolean)
		.join(" ");
	const titleClass = isCompact
		? "text-lg font-black leading-snug text-(--color-song-foreground)"
		: "text-xl font-black leading-snug text-(--color-song-foreground)";
	const artistClass = isCompact
		? "text-[0.7rem] font-bold uppercase tracking-widest text-(--color-muted-foreground)"
		: "text-sm font-bold uppercase tracking-wider text-(--color-muted-foreground)";
	const editButtonClass =
		"inline-flex min-h-11 min-w-11 items-center justify-center bg-(--color-accent) text-[#fffdf5] transition hover:bg-(--color-accent-hover) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--color-accent)";
	const editButton = (
		<button
			type="button"
			onClick={(event) => {
				event.stopPropagation();
				setIsEditModalOpen(true);
			}}
			className={editButtonClass}
			title={t.editSuggestion.buttonTitle}
			aria-label={t.editSuggestion.buttonAria}
		>
			<svg
				className="w-4 h-4"
				fill="none"
				stroke="currentColor"
				viewBox="0 0 24 24"
			>
				<title>{t.editSuggestion.iconTitle}</title>
				<path
					strokeLinecap="round"
					strokeLinejoin="round"
					strokeWidth={2}
					d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
				/>
			</svg>
		</button>
	);

	const excerpts = getLyricExcerpts(lyricSample, lang);

	const contextHebrew = songContext?.he?.trim() ? songContext.he : undefined;
	const contextEnglish = songContext?.en?.trim() ? songContext.en : undefined;
	const contextContent =
		lang === "he"
			? (contextHebrew ?? contextEnglish)
			: (contextEnglish ?? contextHebrew);
	const contextDir =
		lang === "he"
			? contextHebrew
				? "rtl"
				: "ltr"
			: contextEnglish
				? "ltr"
				: "rtl";

	const normalizedHighlight = highlightTerm?.trim();
	const escapeRegex = (value: string) =>
		value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
	const highlightText = (text?: string): ReactNode => {
		if (!text || !normalizedHighlight) return text;
		const pattern = new RegExp(`(${escapeRegex(normalizedHighlight)})`, "ig");
		const nodes: ReactNode[] = [];
		let lastIndex = 0;
		text.replace(pattern, (match, _group, offset) => {
			if (offset > lastIndex) {
				nodes.push(
					<span key={`t-${offset}`}>{text.slice(lastIndex, offset)}</span>,
				);
			}
			nodes.push(
				<mark
					key={`h-${offset}`}
					className="rounded-sm bg-(--color-accent) px-0.5 font-bold text-[#fffdf5]"
				>
					{match}
				</mark>,
			);
			lastIndex = offset + match.length;
			return match;
		});
		if (lastIndex < text.length) {
			nodes.push(<span key={`t-${lastIndex}`}>{text.slice(lastIndex)}</span>);
		}
		return nodes;
	};

	return (
		<>
			<div className={`${containerClasses} group`}>
				{hasSongIdentity && !hideHeader && (
					<div
						className={`ps-12 sm:ps-0 ${
							lang === "he"
								? isCompact
									? "flex flex-col gap-0.5"
									: "flex flex-col gap-1.5"
								: isCompact
									? "flex flex-col gap-0.5"
									: "flex flex-col gap-1"
						}`}
					>
						{lang === "he" ? (
							<>
								<span className={`${artistClass} boombox-song-artist`}>
									{highlightText(songObj.artist)}
								</span>
								<h3 className={titleClass}>{highlightText(songObj.name)}</h3>
							</>
						) : (
							<>
								<h3 className={titleClass}>{highlightText(songObj.name)}</h3>
								<span className={`${artistClass} boombox-song-artist`}>
									{highlightText(songObj.artist)}
								</span>
							</>
						)}
					</div>
				)}

				{!isCompact && (excerpts.length > 0 || contextContent) && (
					<div className="pt-3 border-t border-(--color-border) space-y-2">
						{contextContent && (
							<p
								className="pass-it-on-song-context text-[0.78rem] leading-relaxed text-(--color-muted-foreground) text-start"
								dir={contextDir}
							>
								{highlightText(contextContent)}
							</p>
						)}
						{contextContent && songContext?.sources?.length ? (
							<ul
								className="flex flex-wrap gap-x-3 gap-y-1 text-xs"
								dir={lang === "he" ? "rtl" : "ltr"}
							>
								{songContext.sources.map((source) => (
									<li key={source.url}>
										<a
											href={source.url}
											target="_blank"
											rel="noreferrer"
											className="pass-it-on-song-citation inline-block py-1 text-(--color-song-foreground) underline focus-visible:outline-2 focus-visible:outline-current"
										>
											{source[lang]}
										</a>
									</li>
								))}
							</ul>
						) : null}
						{excerpts.length > 0 && (
							<div className="pass-it-on-song-lyrics">
								{excerpts.map((excerpt, index) => (
									<figure key={excerpt.lang}>
										<figcaption>
											{index === 0 && <ArchiveIcon name="mic" />}
											{excerpt.label}
										</figcaption>
										<blockquote
											className="pass-it-on-song-quote"
											dir={excerpt.lang === "en" ? "ltr" : "rtl"}
											lang={excerpt.lang}
										>
											"{highlightText(excerpt.text)}"
										</blockquote>
									</figure>
								))}
							</div>
						)}
					</div>
				)}

				{hasSongIdentity && (
					<div
						className={`flex flex-wrap gap-2 pt-3 border-t border-(--color-border) ${lang === "he" ? "flex-row-reverse" : ""}`}
					>
						{hasFullLyrics ? (
							<button
								type="button"
								onClick={(event) => {
									event.stopPropagation();
									setIsLyricsOpen(true);
								}}
								aria-haspopup="dialog"
								className="inline-flex min-h-11 items-center justify-center border-2 border-(--color-control-border) bg-(--color-accent) px-3 py-1 text-center text-xs font-black text-[#fffdf5] transition hover:bg-(--color-accent-hover) focus-visible:outline-2 focus-visible:outline-(--color-accent)"
							>
								{t.fullLyrics.button}
							</button>
						) : lyricsLink ? (
							<a
								href={lyricsLink}
								target="_blank"
								rel="noreferrer"
								onClick={(event) => event.stopPropagation()}
								className="inline-flex min-h-11 items-center justify-center border-2 border-(--color-control-border) bg-(--color-accent) px-3 py-1 text-center text-xs font-black text-[#fffdf5] transition hover:bg-(--color-accent-hover) focus-visible:outline-2 focus-visible:outline-(--color-accent)"
							>
								{t.lyrics}
							</a>
						) : null}
						{hasFullLyrics && lyricsLink && (
							<a
								href={lyricsLink}
								target="_blank"
								rel="noreferrer"
								className="inline-flex min-h-11 items-center justify-center border-2 border-(--color-control-border) bg-(--color-control-background) px-3 py-1 text-center text-xs font-black text-(--color-accent) transition wobble-sm hover:border-(--color-accent) hover:bg-(--color-accent) hover:text-[#fffdf5]"
							>
								{t.lyrics}
							</a>
						)}
						{links?.song_info && (
							<a
								href={links.song_info}
								target="_blank"
								rel="noreferrer"
								className="inline-flex min-h-11 items-center justify-center border-2 border-(--color-control-border) bg-(--color-control-background) px-3 py-1 text-center text-xs font-black text-(--color-accent) transition wobble-sm hover:border-(--color-accent) hover:bg-(--color-accent) hover:text-[#fffdf5]"
							>
								{t.info}
							</a>
						)}
						{links?.youtube && (
							<a
								href={links.youtube}
								target="_blank"
								rel="noreferrer"
								className="inline-flex min-h-11 items-center justify-center border-2 border-(--color-control-border) bg-(--color-control-background) px-3 py-1 text-center text-xs font-black text-(--color-accent) transition wobble-sm hover:border-(--color-accent) hover:bg-(--color-accent) hover:text-[#fffdf5]"
							>
								{t.youtube}
							</a>
						)}
						{editButton}
					</div>
				)}
			</div>

			{hasFullLyrics && isLyricsOpen && (
				<FullLyricsDialog
					song={songObj}
					lang={lang}
					onClose={() => setIsLyricsOpen(false)}
				/>
			)}

			{hasSongIdentity && isEditModalOpen && (
				<SongFormDialog
					lang={lang}
					artistNames={[songObj.artist]}
					languageNames={songObj.language ? [songObj.language] : []}
					editSong={songObj}
					translations={t.submitSongForm}
					onClose={() => setIsEditModalOpen(false)}
				/>
			)}
		</>
	);
}
