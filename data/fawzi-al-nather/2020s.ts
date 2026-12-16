import type { FileSongList } from "../../timeline/types";

export const fawziAlNather2020s = [
	{
		name: "VISA (فيزا)",
		artist: "Fawzi & Al Nather",
		language: "Arabic",
		published_date: "2026-10-08",
		political_leaning: "unknown",
		lyric_sample: {
			original_language: "ar",
			arabic: "بعمان اصبح فنان بس الجسر بيعرفناش",
			hebrew: "בעמאן אני נעשה אמן, אבל הגשר לא מכיר בנו.",
			english_translation:
				"In Amman I become an artist, but the bridge doesn’t recognize us.",
		},
		context: {
			en: "The chorus contrasts being received as an artist in Amman with not being recognized at a border crossing. Wara El Mazzika connects that contrast to the visa and travel restrictions Palestinian musicians face when touring abroad.",
			he: "הפזמון מעמיד זה מול זה את הקבלה כאמן בעמאן ואת חוסר ההכרה במעבר הגבול. Wara El Mazzika מקשר את הניגוד הזה למגבלות האשרה והנסיעה שמוזיקאים פלסטינים נתקלים בהן בסיבובי הופעות בחו״ל.",
			sources: [
				{
					url: "https://waraelmazzika.com/fawzi-al-nather-address-systemic-barriers-faced-by-palestinian-artists-on-visa/",
					en: "Wara El Mazzika: the single and touring restrictions",
					he: "Wara El Mazzika: הסינגל ומגבלות על סיבובי הופעות",
				},
			],
		},
		links: {
			lyrics:
				"https://azlyrics.biz/other/%d9%81%d9%88%d8%b2%d9%8a-lyrics/%d9%81%d9%88%d8%b2%d9%8a-visa-%d9%81%d9%8a%d8%b2%d8%a7-fawzi-pse-lyrics/",
			song_info: "https://bltnm.bandcamp.com/track/visa",
		},
	},
	{
		name: "Arak (أراك)",
		artist: "Fawzi & Al Nather",
		collaborators: ["SHBASH"],
		language: "Arabic",
		published_date: "2026-11-06",
		political_leaning: "unknown",
		context: {
			en: "Fawzi and SHBASH trade verses about spatial imprisonment and internal freedom. Reviews in English and Arabic connect the song to military control through checkpoints, K-9 units, border and crossing bureaucracy, and Guantanamo imagery.",
			he: "פאוזי ו-SHBASH מחליפים ביתים על כליאה מרחבית וחירות פנימית. ביקורות באנגלית ובערבית קושרות את השיר לשליטה צבאית באמצעות מחסומים, כלבי K-9, הבירוקרטיה של גבולות ומעברים ודימויי גואנטנמו.",
			sources: [
				{
					url: "https://scenenoise.com/New-Music/Fawzi-Al-Nather-Unpack-Geopolitical-Illusions-on-EP-LE5A",
					en: "Scene Noise on the EP and Arak",
					he: "Scene Noise על המיני־אלבום ועל Arak",
				},
				{
					url: "https://ar.waraelmazzika.com/%d9%81%d9%88%d8%b2%d9%8a-%d9%88%d8%a7%d9%84%d9%86%d8%a7%d8%b8%d8%b1-%d9%8a%d9%85%d8%b2%d8%ac%d8%a7%d9%86-%d8%a7%d9%84%d9%87%d9%88%d9%8a%d8%a9-%d8%a7%d9%84%d8%b9%d8%b1%d8%a8%d9%8a%d8%a9-%d9%88%d8%a7/",
					en: "Wara El Mazzika’s Arabic review of Arak",
					he: "הביקורת בערבית של Wara El Mazzika על Arak",
				},
			],
		},
		links: {
			song_info: "https://bltnm.bandcamp.com/track/arak",
		},
	},
] satisfies FileSongList;
