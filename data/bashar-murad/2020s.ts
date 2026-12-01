import type { FileSongList } from "../../timeline/types";

export const basharMurad2020s = [
	{
		name: "Antenne (انتين)",
		artist: "Bashar Murad (بشار مراد)",
		collaborators: ["Tamer Nafar (תאמר נפאר)"],
		language: "Arabic",
		published_date: "2021-06-11",
		political_leaning: "unknown",
		lyric_sample: {
			original_language: "ar",
			arabic: "بحاول افلت من واقع عندو عضة روتفايلر",
			hebrew: "אני מנסה להימלט ממציאות שנושכת כמו רוטוויילר.",
			english_translation:
				"I’m trying to get away from a reality with a Rottweiler’s bite.",
		},
		context: {
			he: "הבית של נפאר מציג את הדובר כפלסטיני, ואז משווה את המציאות שממנה הוא מבקש להימלט לנשיכה של רוטוויילר. הרצון החוזר לכבות את האנטנה מבטא משאלה להתנתק לרגע מהלחץ הזה.",
			en: "Nafar’s verse identifies the speaker as Palestinian before comparing the reality he wants to escape to a Rottweiler’s bite. The recurring wish to switch off the antenna makes tuning out that pressure a brief fantasy.",
			sources: [
				{
					url: "https://scenenoise.com/New-Music/ANTENNE-Video-Brings-Together-Palestine-s-Bashar-Murad-Tamer-Nafar",
					he: "SceneNoise: ההקשר הפלסטיני של השיר",
					en: "SceneNoise: the song’s Palestinian context",
				},
			],
		},
		links: {
			lyrics: "https://poparabia.com/album/maskhara-ep/",
			song_info: "https://open.spotify.com/track/1fBM8bZvzYcxEFCFFVLCno",
		},
	},
	{
		name: "ITSAHELL!",
		artist: "Bashar Murad (بشار مراد)",
		published_date: "2024-06-28",
		language: "English",
		political_leaning: "left",
		lyric_sample: {
			original_language: "en",
			english_translation: "I dream of a place where we are all free",
			hebrew: "אני חולם על מקום שבו כולנו חופשיים.",
		},
		context: {
			en: "Murad imagines freedom regardless of religion, race, gender or sexuality. He sets that vision against the chorus about exiles and life under occupation, which the Martlet connects to the Palestinian experience under Israeli rule. The left classification reflects the song’s criticism of occupation and its call for equal freedom, not any party affiliation.",
			he: "מוראד מדמיין חירות לכולם, בלי הבדל דת, גזע, מגדר או נטייה מינית. הוא מעמיד את החזון הזה מול פזמון על גולים ועל חיים תחת כיבוש, שביקורת ב־Martlet קושרת לחוויה הפלסטינית תחת שלטון ישראלי. הסיווג כשמאל משקף את ביקורת השיר על הכיבוש ואת הדרישה לחירות שווה, לא שיוך מפלגתי.",
			sources: [
				{
					url: "https://martlet.ca/a-pop-protest-for-palestine-bashar-murads-itsahell/",
					en: "The Martlet: release and protest against occupation",
					he: "The Martlet: ההוצאה והמחאה נגד הכיבוש",
				},
				{
					url: "https://scenenoise.com/New-Music/ANTENNE-Video-Brings-Together-Palestine-s-Bashar-Murad-Tamer-Nafar",
					en: "SceneNoise: Murad’s collaboration with rapper Tamer Nafar",
					he: "SceneNoise: שיתוף הפעולה של מוראד עם הראפר תאמר נפאר",
				},
			],
		},
		links: {
			song_info: "https://music.apple.com/fi/song/itsahell/1753921211",
			lyrics: "https://basharmurad.bandcamp.com/track/itsahell-single",
		},
	},
] satisfies FileSongList;
