import { filterSongs } from "./model.mjs";
import { songs } from "./songs.mjs";

const copy = {
	en: {
		draft: "EXPERIMENTAL DRAFT",
		eyebrow: "A DIFFERENT WAY TO READ THE ARCHIVE",
		title: "The track.<br>Not the person.",
		description:
			"What if political leaning belonged to a song — not its artist? Explore a more careful reading, grounded in lyrics and the moment they were released.",
		explore: "Explore the draft ↓",
		p1: ["Read the song", "A stance at release, not a permanent artist label."],
		p2: [
			"Keep place separate",
			"Scene and geography are context, not ideology.",
		],
		p3: [
			"Show the evidence",
			"An original lyric, a source and a reason. Every time.",
		],
		collectionEyebrow: "SIDE A / A SMALL LISTENING SET",
		collection: "Six tracks. More than two sides.",
		methodology: "How the labels work ↗",
		search: "Search tracks, artists, themes…",
		scenes: {
			all: "All scenes",
			israeli: "Israeli scene",
			palestinian: "Gaza / Palestinian scene",
			collaborative: "Cross-scene collective",
		},
		stances: {
			all: "All song stances",
			left: "Left / dovish",
			right: "Right / hawkish",
			unclear: "Unclear / mixed voices",
			outside: "Not on Israeli left–right axis",
		},
		reset: "Reset",
		sceneLabel: "Filter by scene",
		stanceLabel: "Filter by song stance",
		sample: "CURATED EXAMPLES · NOT THE FULL CATALOG",
		count: (n) => `${n} of ${songs.length} tracks`,
		emptyTitle: "No tracks on this side.",
		emptyText: "Try another filter, or reset to hear the whole set.",
		inspect: "Read the evidence",
		selected: "Reading now",
		atRelease: "SONG STANCE AT RELEASE",
		scene: "SCENE / GEOGRAPHY",
		provisional: "PROPOSED READING",
		themeOutside: "Excerpt theme: outside axis",
		themeScope: "Theme only · whole-song stance unassessed",
		themeAtRelease: "DOCUMENTED EXCERPT THEME",
		recordingCredits: "Linked recording credits",
		audioLink: "Audio evidence · 0:30 ↗",
		evidence: {
			direct: "Direct wording · provisional reading",
			mixed: "Quoted voices · stance unresolved",
			limited: "Limited excerpt · interpretation bounded",
		},
		original: "THE WORDS IN CONTEXT",
		translation: "English rendering",
		why: "Why this reading?",
		context: "At the time of release",
		boundary: "What this does not tell us",
		lyricLink: "Lyric source ↗",
		recording: "Recording / release ↗",
		sceneSource: "Scene source ↗",
		sourceNote:
			"Excerpts and dates come from existing catalog records. The proposed readings have not changed the live archive. Source sites may restrict access; links require internet.",
		sourceRecord: "Catalog record ↗",
		noRecording: "",
		compare: "Compare the two models",
		old: "ARTIST-BASED MODEL",
		oldText:
			"One artist label follows every track, across years and quoted voices.",
		next: "SONG-BASED MODEL",
		nextText:
			"Each release gets its own evidence, context and uncertainty. A second song can read differently without implying a change of personal beliefs.",
		methodEyebrow: "READING NOTES / DRAFT 01",
		methodTitle: "Context before categories.",
		method: [
			[
				"The unit is a release",
				"Interpret the song's words and release context. Do not import an artist's reputation, later statements or presumed private beliefs.",
			],
			[
				"Theme first, axis second",
				"Peace, retaliation, belonging and governance are themes. Left / dovish and right / hawkish are optional readings within Israeli conflict discourse — not universal political identities.",
			],
			[
				"Unclear is not center",
				"Use unclear when the Israeli dove/hawk question is relevant but the evidence does not establish a position, for example because lyrics are sparse, satirical or quote conflicting voices. Center needs positive evidence; it is not a fallback.",
			],
			[
				"Outside the Israeli axis is not apolitical",
				"The filter ‘Not on Israeli left–right axis’ groups a different evidenced question, such as leaving home or local corruption—not merely sparse lyrics. The two Gaza badges apply to the documented excerpt theme only; their whole-song stance is unassessed. Origin never determines the label, and any scene can produce songs addressing Israeli dove/hawk policy.",
			],
			[
				"Scene is a separate dimension",
				"Scene / geography needs its own source and can include collaborations. It does not establish ethnicity, citizenship, organizational affiliation or personal beliefs. No PLO or faction membership is asserted in these examples.",
			],
			[
				"A draft, not an automated verdict",
				"These six examples test the interface, not a reviewed reclassification of the catalog. Evidence notes refer to the excerpts shown, not a full-lyrics audit; follow the sources to challenge a reading. No production data is written.",
			],
		],
		footer:
			"An isolated design experiment. No live classifications changed. No personal beliefs inferred.",
		close: "Close reading notes",
		detailLabel: "Selected song and lyric evidence",
		backResults: "↑ Back to results",
	},
	he: {
		draft: "טיוטה ניסיונית",
		eyebrow: "דרך אחרת לקרוא את הארכיון",
		title: "השיר.<br>לא האדם.",
		description:
			"מה אם הנטייה הפוליטית הייתה שייכת לשיר — ולא לאמן? קריאה זהירה יותר, המבוססת על המילים ועל הרגע שבו יצאו לאור.",
		explore: "לגלות את הטיוטה ↓",
		p1: ["קוראים את השיר", "עמדה בעת ההוצאה, לא תווית קבועה לאמן."],
		p2: ["מפרידים בין מקום לעמדה", "סצנה וגאוגרפיה הן הקשר, לא אידאולוגיה."],
		p3: ["מראים את הראיות", "מילים במקור, מקור והסבר. בכל פעם."],
		collectionEyebrow: "צד א׳ / מקבץ קטן להאזנה",
		collection: "שישה שירים. יותר משני צדדים.",
		methodology: "איך הסיווג עובד ↖",
		search: "חיפוש שירים, אמנים, נושאים…",
		scenes: {
			all: "כל הסצנות",
			israeli: "הסצנה הישראלית",
			palestinian: "סצנה עזתית / פלסטינית",
			collaborative: "הרכב חוצה סצנות",
		},
		stances: {
			all: "כל עמדות השירים",
			left: "שמאל / יוניות",
			right: "ימין / ניציות",
			unclear: "לא ברור / קולות מעורבים",
			outside: "לא על ציר שמאל–ימין ישראלי",
		},
		reset: "איפוס",
		sceneLabel: "סינון לפי סצנה",
		stanceLabel: "סינון לפי עמדת השיר",
		sample: "דוגמאות נבחרות · לא הקטלוג המלא",
		count: (n) => `${n} מתוך ${songs.length} שירים`,
		emptyTitle: "אין שירים בצד הזה.",
		emptyText: "אפשר לנסות סינון אחר או לאפס כדי לחזור למקבץ המלא.",
		inspect: "לקריאת הראיות",
		selected: "בקריאה כעת",
		atRelease: "עמדת השיר בעת ההוצאה",
		scene: "סצנה / גאוגרפיה",
		provisional: "קריאה מוצעת",
		themeOutside: "נושא הקטע: מחוץ לציר",
		themeScope: "הנושא בלבד · עמדת השיר המלא לא הוערכה",
		themeAtRelease: "הנושא המתועד בקטע",
		recordingCredits: "קרדיטים בהקלטה המקושרת",
		audioLink: "ראיית שמע · 0:30 ↖",
		evidence: {
			direct: "ניסוח ישיר · קריאה מוצעת",
			mixed: "קולות מצוטטים · העמדה לא הוכרעה",
			limited: "קטע מוגבל · פרשנות תחומה",
		},
		original: "המילים בתוך ההקשר",
		translation: "תרגום לעברית",
		why: "למה הקריאה הזאת?",
		context: "בעת היציאה לאור",
		boundary: "מה אי אפשר להסיק מכאן",
		lyricLink: "מקור המילים ↖",
		recording: "הקלטה / הוצאה ↖",
		sceneSource: "מקור הסצנה ↖",
		sourceNote:
			"הקטעים והתאריכים מגיעים מרשומות קיימות בקטלוג. הקריאות המוצעות אינן משנות את הארכיון החי. אתרי המקור עשויים להגביל גישה; הקישורים מצריכים אינטרנט.",
		sourceRecord: "הרשומה בקטלוג ↖",
		noRecording: "",
		compare: "השוואה בין שני המודלים",
		old: "מודל המבוסס על האמן",
		oldText: "תווית אחת לאמן מלווה כל שיר, לאורך שנים ובין קולות מצוטטים.",
		next: "מודל המבוסס על השיר",
		nextText:
			"כל הוצאה מקבלת ראיות, הקשר ואי־ודאות משלה. שיר אחר יכול להיקרא אחרת בלי להעיד על שינוי באמונה אישית.",
		methodEyebrow: "הערות קריאה / טיוטה 01",
		methodTitle: "הקשר לפני קטגוריות.",
		method: [
			[
				"יחידת הקריאה היא ההוצאה",
				"מפרשים את מילות השיר ואת ההקשר בעת ההוצאה. לא מייבאים מוניטין של האמן, אמירות מאוחרות או אמונות פרטיות משוערות.",
			],
			[
				"קודם נושא, אחר כך ציר",
				"שלום, נקם, שייכות וממשל הם נושאים. שמאל / יוניות וימין / ניציות הן קריאות אפשריות בשיח הסכסוך הישראלי — לא זהויות פוליטיות אוניברסליות.",
			],
			[
				"לא ברור אינו מרכז",
				"משתמשים בלא ברור כשהשאלה על הציר הישראלי של יוניות מול ניציות רלוונטית, אך הראיות אינן מבססות עמדה, למשל כשהקטע קצר, סאטירי או מצטט קולות מנוגדים. עמדת מרכז מצריכה ראיה חיובית; היא אינה ברירת מחדל.",
			],
			[
				"מחוץ לציר הישראלי אינו א־פוליטי",
				"המסנן ׳לא על ציר שמאל–ימין ישראלי׳ מקבץ שאלה מתועדת אחרת, למשל עזיבת הבית או שחיתות מקומית — ולא רק קטע קצר. בשתי הדוגמאות מעזה התג מתייחס לנושא הקטע בלבד; עמדת השיר המלא לא הוערכה. המוצא לעולם אינו קובע את הסיווג, ומכל סצנה יכולים לצאת שירים העוסקים במדיניות ישראלית יונית או ניצית.",
			],
			[
				"סצנה היא ממד נפרד",
				"סצנה / גאוגרפיה מצריכות מקור נפרד ויכולות לכלול שיתופי פעולה. הן אינן קובעות מוצא אתני, אזרחות, שיוך ארגוני או אמונות אישיות. בדוגמאות אין קביעה על חברות באש״ף או בארגון אחר.",
			],
			[
				"טיוטה, לא פסק דין אוטומטי",
				"שש הדוגמאות בוחנות את הממשק, ולא מסווגות מחדש את הקטלוג. הערות הראיות מתייחסות לקטעים המוצגים ולא לבדיקת מלוא המילים; אפשר לפתוח את המקורות ולבחון את הקריאה. אין כתיבה לנתוני הייצור.",
			],
		],
		footer:
			"ניסוי עיצובי נפרד. הסיווגים באתר החי לא השתנו. אין הסקה על אמונות אישיות.",
		close: "סגירת הערות הקריאה",
		detailLabel: "השיר הנבחר והראיות מהמילים",
		backResults: "↑ חזרה לרשימת השירים",
	},
};

let lang = "en";
let selectedId = songs[0].id;
let query = "";
let scene = "all";
let stance = "all";
const el = (id) => document.getElementById(id);
const escapeHtml = (value) =>
	String(value).replace(
		/[&<>"']/g,
		(c) =>
			({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
				c
			],
	);
const link = (url, text) =>
	`<a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(text)}</a>`;

function readUrl() {
	const params = new URLSearchParams(location.search);
	lang = params.get("lang") === "he" ? "he" : "en";
	selectedId = songs.some((song) => song.id === params.get("song"))
		? params.get("song")
		: songs[0].id;
	query = params.get("q") || "";
	scene = Object.hasOwn(copy.en.scenes, params.get("scene"))
		? params.get("scene")
		: "all";
	stance = Object.hasOwn(copy.en.stances, params.get("stance"))
		? params.get("stance")
		: "all";
	el("search").value = query;
}

function syncUrl(mode = "replace") {
	const url = new URL(location.href);
	url.searchParams.set("lang", lang);
	url.searchParams.set("song", selectedId);
	for (const [key, value] of [
		["q", query],
		["scene", scene === "all" ? "" : scene],
		["stance", stance === "all" ? "" : stance],
	]) {
		if (value) url.searchParams.set(key, value);
		else url.searchParams.delete(key);
	}
	if (url.href !== location.href) {
		if (mode === "push") history.pushState(null, "", url);
		else history.replaceState(null, "", url);
	}
}

function focusAndReveal(target, block = "start") {
	if (!target) return;
	target.focus({ preventScroll: true });
	target.scrollIntoView({
		behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
			? "auto"
			: "smooth",
		block,
	});
}

function applyEvidenceScope(root, song) {
	if (song.stance !== "outside") return;
	const t = copy[lang];
	root.querySelector(".stance-badge").textContent = t.themeOutside;
	const header = root.querySelector(".detail-top .eyebrow");
	if (header) header.textContent = t.themeAtRelease;
	const note = document.createElement("p");
	note.className = "stance-scope";
	note.textContent = t.themeScope;
	root.querySelector(".card-bottom, .badge-row").after(note);
}

function renderDetail(song) {
	const t = copy[lang];
	if (!song) {
		el("detail").innerHTML = "";
		return;
	}
	const translated = song.originalLang !== lang;
	el("detail").innerHTML =
		`<div class="evidence-panel"><div class="detail-top"><span class="eyebrow">${t.atRelease}</span><span class="detail-year">${song.year.slice(0, 4)}</span></div><h2 dir="auto">${escapeHtml(song.title[lang])}</h2><p class="detail-artist" dir="auto">${escapeHtml(song.artist)}</p><div class="badge-row"><span class="stance-badge ${song.stance}">${t.stances[song.stance]}</span><span class="provisional">${t.provisional}</span></div><p class="theme">${escapeHtml(song.theme[lang])}</p><div class="quote-section"><p class="eyebrow">${t.original}</p><blockquote lang="${song.originalLang}" dir="${song.originalLang === "en" ? "ltr" : "rtl"}">${escapeHtml(song.original)}</blockquote>${translated ? `<p class="translation-label">${t.translation}</p><p class="translation" dir="${lang === "he" ? "rtl" : "ltr"}">${escapeHtml(song.translation[lang])}</p>` : ""}<div class="evidence-strength"><span aria-hidden="true">◉</span> ${t.evidence[song.evidence]}</div></div><section class="reason"><h3>${t.why}</h3><p>${escapeHtml(song.explanation[lang])}</p></section><section class="release-context"><h3>${t.context}</h3><p>${escapeHtml(song.context[lang])}</p></section><section class="scene-box"><span class="eyebrow">${t.scene}</span><p>${t.scenes[song.scene]}</p>${link(song.sceneSource, t.sceneSource)}</section><details class="boundary"><summary>${t.boundary}</summary><p>${escapeHtml(song.boundary[lang])}</p></details><div class="source-links">${link(song.lyrics, t.lyricLink)}${song.recording ? link(song.recording, t.recording) : ""}${link(`https://github.com/ItamarShDev/conflict-bars/blob/71c8f7b/${song.catalog}`, t.sourceRecord)}</div><p class="source-note">${t.sourceNote}</p><details class="compare"><summary>${t.compare}</summary><div class="comparison"><div><h4>${t.old}</h4><p>${t.oldText}</p></div><div><h4>${t.next}</h4><p>${t.nextText}</p></div></div></details></div>`;
	applyEvidenceScope(el("detail"), song);
	if (song.recordingCredits) {
		const credits = document.createElement("p");
		credits.className = "recording-credits";
		credits.textContent = `${t.recordingCredits}: ${song.recordingCredits[lang]}`;
		el("detail").querySelector(".detail-artist").after(credits);
	}
	if (song.audioEvidence)
		el("detail").querySelector(".source-links a").textContent = t.audioLink;
	const heading = el("detail").querySelector("h2");
	heading.id = "evidence-title";
	heading.tabIndex = -1;
	for (const position of el("detail").querySelectorAll(
		".detail-artist, .compare",
	)) {
		const button = document.createElement("button");
		button.type = "button";
		button.className = "return-results";
		button.textContent = t.backResults;
		button.addEventListener("click", () =>
			focusAndReveal(
				el("song-list").querySelector(`[data-song="${selectedId}"]`),
				"center",
			),
		);
		position.after(button);
	}
}

function renderResults() {
	const t = copy[lang];
	const visible = filterSongs(songs, { query, scene, stance });
	if (visible.length && !visible.some((s) => s.id === selectedId))
		selectedId = visible[0].id;
	el("result-count").textContent = t.count(visible.length);
	el("empty").hidden = visible.length > 0;
	el("song-list").innerHTML = visible
		.map(
			(song) =>
				`<button type="button" class="song-card ${song.stance} ${song.id === selectedId ? "active" : ""}" data-song="${song.id}" aria-pressed="${song.id === selectedId}"><span class="card-top"><span class="track-index">${String(songs.indexOf(song) + 1).padStart(2, "0")} / ${song.year.slice(0, 4)}</span><span class="scene-mini">${t.scenes[song.scene]}</span></span><span class="song-title" dir="auto">${escapeHtml(song.title[lang])}</span><span class="song-artist" dir="auto">${escapeHtml(song.artist)}</span><span class="card-bottom"><span class="stance-badge ${song.stance}">${t.stances[song.stance]}</span><span class="card-arrow" aria-hidden="true">${song.id === selectedId ? "●" : "↗"}</span></span><span class="card-hint">${song.id === selectedId ? t.selected : t.inspect}</span></button>`,
		)
		.join("");
	for (const button of el("song-list").querySelectorAll("button")) {
		applyEvidenceScope(
			button,
			songs.find((song) => song.id === button.dataset.song),
		);
		button.addEventListener("click", () => {
			selectedId = button.dataset.song;
			renderResults();
			syncUrl("push");
			focusAndReveal(el("evidence-title"));
		});
	}
	renderDetail(visible.find((song) => song.id === selectedId));
}

function renderLocale() {
	const t = copy[lang];
	document.documentElement.lang = lang;
	document.documentElement.dir = lang === "he" ? "rtl" : "ltr";
	document.title =
		lang === "he"
			? "קונפליקט בארס — מעבדת עמדת השיר"
			: "Conflict Bars — Song Stance Lab";
	for (const [id, value] of Object.entries({
		"draft-label": t.draft,
		eyebrow: t.eyebrow,
		"hero-description": t.description,
		"explore-link": t.explore,
		"collection-eyebrow": t.collectionEyebrow,
		"collection-title": t.collection,
		"method-open": t.methodology,
		reset: t.reset,
		"scene-label": t.sceneLabel,
		"stance-label": t.stanceLabel,
		"sample-note": t.sample,
		"empty-title": t.emptyTitle,
		"empty-text": t.emptyText,
		"footer-note": t.footer,
		"method-eyebrow": t.methodEyebrow,
		"method-title": t.methodTitle,
	}))
		el(id).textContent = value;
	el("hero-title").innerHTML = t.title;
	for (let n = 1; n <= 3; n++) {
		el(`p${n}-title`).textContent = t[`p${n}`][0];
		el(`p${n}-text`).textContent = t[`p${n}`][1];
	}
	el("search").placeholder = t.search;
	el("search").setAttribute("aria-label", t.search);
	el("detail").setAttribute("aria-label", t.detailLabel);
	el("locale").textContent = lang === "en" ? "עברית ↗" : "English ↗";
	el("locale").setAttribute("lang", lang === "en" ? "he" : "en");
	el("scene").innerHTML = Object.entries(t.scenes)
		.map(([key, text]) => `<option value="${key}">${text}</option>`)
		.join("");
	el("stance").innerHTML = Object.entries(t.stances)
		.map(([key, text]) => `<option value="${key}">${text}</option>`)
		.join("");
	el("scene").value = scene;
	el("stance").value = stance;
	el("method-close").setAttribute("aria-label", t.close);
	el("method-body").innerHTML = t.method
		.map(
			([title, text], index) =>
				`<section class="method-section"><span class="step">0${index + 1}</span><div><h3>${title}</h3><p>${text}</p></div></section>`,
		)
		.join("");
	renderResults();
}

el("search").addEventListener("input", (event) => {
	query = event.target.value;
	renderResults();
	syncUrl();
});
el("scene").addEventListener("change", (event) => {
	scene = event.target.value;
	renderResults();
	syncUrl("push");
});
el("stance").addEventListener("change", (event) => {
	stance = event.target.value;
	renderResults();
	syncUrl("push");
});
el("reset").addEventListener("click", () => {
	query = "";
	scene = "all";
	stance = "all";
	el("search").value = "";
	renderLocale();
	syncUrl("push");
});
el("locale").addEventListener("click", () => {
	lang = lang === "en" ? "he" : "en";
	renderLocale();
	syncUrl("push");
});
el("method-open").addEventListener("click", () =>
	el("method-dialog").showModal(),
);
el("method-close").addEventListener("click", () => el("method-dialog").close());
el("method-dialog").addEventListener("click", (event) => {
	if (event.target === el("method-dialog")) {
		const rect = event.target.getBoundingClientRect();
		if (
			event.clientX < rect.left ||
			event.clientX > rect.right ||
			event.clientY < rect.top ||
			event.clientY > rect.bottom
		)
			event.target.close();
	}
});
window.addEventListener("popstate", () => {
	readUrl();
	renderLocale();
});
readUrl();
renderLocale();
syncUrl();
