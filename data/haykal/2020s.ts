import type { FileSongList } from "../../timeline/types";

export const haykal2020s = [
	{
		name: "Belef Bedoor (بلف بدور)",
		artist: "Haykal (هيكل)",
		published_date: "2020-03-03",
		language: "Arabic",
		political_leaning: "unknown",
		lyric_sample: {
			original_language: "ar",
			arabic: "السفر صعب في هيك جواز",
			hebrew: "קשה לנסוע עם דרכון כזה",
			english_translation: "It’s hard to travel with a passport like this",
		},
		context: {
			en: "The verse puts difficulty traveling with a passport alongside money worries and obstacles to making room for oneself. UN reporting documents movement controls affecting Palestinians in the West Bank; the song does not name a border crossing or permit rule.",
			he: "הבית מציב את הקושי לנסוע עם דרכון לצד דאגות כלכליות ומכשולים בדרך ליצירת מרחב אישי. האו״ם תיעד מגבלות תנועה על פלסטינים בגדה המערבית; השיר אינו מציין מעבר גבול או נוהל היתרים מסוים.",
			sources: [
				{
					url: "https://www.ochaopt.org/content/over-700-road-obstacles-control-palestinian-movement-within-west-bank",
					en: "UN reporting on West Bank movement controls",
					he: "תיעוד האו״ם על מגבלות התנועה בגדה המערבית",
				},
			],
		},
		links: {
			lyrics:
				"https://azlyrics.biz/h/haykal-%d9%87%d9%8a%d9%92%d9%83%d9%84-lyrics/haykal-%d9%87%d9%8a%d9%92%d9%83%d9%84-belef-bedoor-lyrics/",
			song_info: "https://haykal.bandcamp.com/album/hobbi-mish-kafi",
		},
	},
	{
		name: "Ma Btiji (ما بتيجي)",
		artist: "Haykal (هيكل)",
		published_date: "2026-05-22",
		language: "Arabic",
		political_leaning: "unknown",
		links: {
			lyrics: "https://haykal.bandcamp.com/track/ma-btiji",
			song_info: "https://haykal.bandcamp.com/track/ma-btiji",
		},
		lyric_sample: {
			original_language: "ar",
			arabic: "في المستشفى بحضر فيديو لمستشفى في غزة",
			hebrew: "בבית החולים אני צופה בסרטון של בית חולים בעזה.",
			english_translation:
				"In the hospital, I watch a video of a hospital in Gaza.",
		},
		context: {
			en: "After describing lung surgery, Haykal watches footage of a hospital in Gaza and describes it as ruined. A May 2026 WHO analysis documented widespread hospital damage in Gaza; the song does not identify the hospital in the video.",
			he: "אחרי שהוא מספר על ניתוח בריאה, היכל צופה בתיעוד של בית חולים בעזה ומתאר אותו כהרוס. דו״ח של ארגון הבריאות העולמי ממאי 2026 תיעד נזק נרחב לבתי החולים בעזה; השיר אינו מזהה את בית החולים שבסרטון.",
			sources: [
				{
					url: "https://reliefweb.int/report/occupied-palestinian-territory/public-health-situation-analysis-phsa-hostilities-occupied-palestinian-territory-opt-11-may-2026",
					en: "WHO analysis of Gaza hospital damage",
					he: "ניתוח ארגון הבריאות העולמי על הפגיעה בבתי החולים בעזה",
				},
			],
		},
	},
	{
		name: "Innahu",
		artist: "Haykal (هيكل)",
		collaborators: ["Bn Khalti"],
		published_date: "2026-10-16",
		language: "Arabic",
		political_leaning: "left",
		links: {
			lyrics: "https://haykal.bandcamp.com/track/innahu",
			song_info: "https://haykal.bandcamp.com/track/innahu",
		},
		lyric_sample: {
			original_language: "ar",
			arabic: "شو يتعاطفوا ودولهم بتزيد في الدم؟",
			hebrew:
				"איך הם יכולים להביע הזדהות כשהמדינות שלהם מגבירות את שפיכות הדמים?",
			english_translation:
				"How can they sympathize when their countries add to the bloodshed?",
		},
		context: {
			en: "Haykal contrasts expressions of sympathy with what he sees as states’ complicity. The verse names Gaza and refers to U.S. military bases; the question voices his argument about responsibility, not an independently verified allegation about any specific strike.",
			he: "היכל מעמת גילויי הזדהות עם מה שהוא רואה כמעורבותן של מדינות בשפיכות הדמים. הבית מזכיר את עזה ומתייחס לבסיסים צבאיים אמריקאיים; השאלה מבטאת את עמדתו בשאלת האחריות ולא קביעה מאומתת לגבי תקיפה מסוימת.",
		},
	},
] satisfies FileSongList;
