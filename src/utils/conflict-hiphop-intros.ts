import type { EventsTimeline } from "../../timeline/types";

type ConflictDetails = NonNullable<EventsTimeline["conflict"]>;

export interface ConflictHipHopIntro {
	en: string;
	he: string;
}

interface ConflictIntroRule {
	match: (conflict: ConflictDetails) => boolean;
	intro: ConflictHipHopIntro;
}

const CONFLICT_HIPHOP_INTRO_RULES: ConflictIntroRule[] = [
	{
		match: (conflict) =>
			/first intifada/i.test(conflict.title ?? "") ||
			/האינתיפאדה הראשונה/.test(conflict.title_he ?? ""),
		intro: {
			en: "Early Hebrew-language acts such as Shabak Samech recorded rap songs during the First Intifada.",
			he: "להקות מוקדמות בעברית כמו שבק ס׳ הקליטו שירי ראפ במהלך האינתיפאדה הראשונה.",
		},
	},
	{
		match: (conflict) =>
			/oslo peace process/i.test(conflict.title) ||
			/תהליך השלום של אוסלו/.test(conflict.title_he ?? ""),
		intro: {
			en: "Songs released around the Oslo period include early Hebrew rap singles alongside emerging Palestinian rap from Lod.",
			he: "שירים מתקופת אוסלו כוללים סינגלים מוקדמים בעברית לצד ראפ פלסטיני מוקדם מלוד.",
		},
	},
	{
		match: (conflict) =>
			/second intifada|al-aqsa/i.test(conflict.title ?? "") ||
			/האינתיפאדה השנייה/.test(conflict.title_he ?? ""),
		intro: {
			en: "Tracks released during the Second Intifada range from Subliminal's nationalist Hebrew singles to DAM's Arabic protest rap and Hadag Nahash's satire.",
			he: "שירים מתקופת האינתיפאדה השנייה משתרעים בין סינגלים לאומניים של סאבלימינל, ראפ מחאה בערבית של דאם וסאטירה של הדג נחש.",
		},
	},
	{
		match: (conflict) =>
			/october 2000 protests/i.test(conflict.title) ||
			/אירועי אוקטובר 2000/.test(conflict.title_he ?? ""),
		intro: {
			en: "DAM's “Innocent Criminals” and System Ali's “Uprising” refer to the October 2000 protests.",
			he: "״פושעים חפים מפשע״ של דאם ו״אפרייזינג״ של סיסטם עלי מתייחסים לאירועי אוקטובר 2000.",
		},
	},
	{
		match: (conflict) =>
			/operation defensive shield/i.test(conflict.title) ||
			/מבצע חומת מגן/.test(conflict.title_he ?? ""),
		intro: {
			en: "Haykal recalls a military incursion in “Vespa” and “Sot Ramallah.” The 2002 entry into Ramallah provides historical context for both tracks.",
			he: "היכל נזכר בכניסה צבאית בשירים ״Vespa״ ו״Sot Ramallah״. כניסת הצבא לרמאללה ב־2002 מספקת רקע היסטורי לשני השירים.",
		},
	},
	{
		match: (conflict) =>
			/disengagement/i.test(conflict.title ?? "") ||
			/ההתנתקות/.test(conflict.title_he ?? ""),
		intro: {
			en: "Songs released around the Gaza disengagement describe fatigue, ideological division, and questioning of leadership.",
			he: "שירים מתקופת ההתנתקות מתארים שחיקה, פלגנות אידיאולוגית וביקורת על ההנהגה.",
		},
	},
	{
		match: (conflict) =>
			/(2006|second) lebanon war/i.test(conflict.title) ||
			/מלחמת לבנון השנייה/.test(conflict.title_he ?? ""),
		intro: {
			en: "Tracks recorded around the Second Lebanon War describe sirens, shelters, reserve duty, and home-front anxiety.",
			he: "שירים שנקלטו סביב מלחמת לבנון השנייה מתארים אזעקות, מקלטים, מילואים וחרדת עורף.",
		},
	},
	{
		match: (conflict) =>
			/cast lead/i.test(conflict.title ?? "") ||
			/עופרת יצוקה/.test(conflict.title_he ?? ""),
		intro: {
			en: "Songs from the Cast Lead period include solidarity tracks on the Israeli side and anti-war verses on the other.",
			he: "שירים מתקופת עופרת יצוקה כוללים שירי הזדהות בצד הישראלי ובתי מחאה אנטי־מלחמתיים בצד השני.",
		},
	},
	{
		match: (conflict) =>
			/pillar of defense/i.test(conflict.title ?? "") ||
			/עמוד ענן/.test(conflict.title_he ?? ""),
		intro: {
			en: "Tracks from the Pillar of Defense period document the routine of sirens, Iron Dome interceptions, and social media feeds.",
			he: "שירים מתקופת עמוד ענן מתעדים שגרת אזעקות, יירוטי כיפת ברזל ורשתות חברתיות.",
		},
	},
	{
		match: (conflict) =>
			/protective edge/i.test(conflict.title ?? "") ||
			/צוק איתן/.test(conflict.title_he ?? ""),
		intro: {
			en: "Songs released around Operation Protective Edge express grief, trauma, and the human cost of the extended fighting.",
			he: "שירים מתקופת צוק איתן מבטאים שכול, טראומה ומחיר אנושי של הלחימה הממושכת.",
		},
	},
	{
		match: (conflict) =>
			/march of return/i.test(conflict.title ?? "") ||
			/צעדת השיבה/.test(conflict.title_he ?? ""),
		intro: {
			en: "Tracks recorded around the March of Return protests include documentary-style storytelling by young Gazan MCs and Israeli periphery artists.",
			he: "שירים מתקופת צעדת השיבה כוללים סיפורים תיעודיים של אמנים צעירים מעזה ומהפריפריה הישראלית.",
		},
	},
	{
		match: (conflict) =>
			/guardian of the walls/i.test(conflict.title ?? "") ||
			/שומר החומות/.test(conflict.title_he ?? ""),
		intro: {
			en: "Songs from the Guardian of the Walls period include viral videos by young Gazan MCs such as MC Abdul and Israeli tracks responding to unrest in mixed cities.",
			he: "שירים מתקופת שומר החומות כוללים סרטונים ויראליים של אמנים צעירים מעזה כמו MC Abdul ותגובות של היפ־הופ ישראלי למהומות בערים המעורבות.",
		},
	},
	{
		match: (conflict) =>
			/swords of iron|israel-hamas/i.test(conflict.title ?? "") ||
			/חרבות ברזל/.test(conflict.title_he ?? ""),
		intro: {
			en: "Songs released after October 7 include wartime tracks and personal accounts of displacement, shock, and loss.",
			he: "שירים שיצאו לאחר ה־7 באוקטובר כוללים שירי מלחמה ותיעודים אישיים של עקירה, הלם ואובדן.",
		},
	},
];

export function getConflictHipHopIntro(
	conflict: ConflictDetails,
	lang: "en" | "he",
): string | null {
	const matched = CONFLICT_HIPHOP_INTRO_RULES.find((rule) =>
		rule.match(conflict),
	);
	return matched ? matched.intro[lang] : null;
}
