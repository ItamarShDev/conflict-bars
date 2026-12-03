import type { FileSongList } from "../../timeline/types";

export const haykal2010s = [
	{
		name: "Vespa",
		artist: "Haykal (هيكل)",
		published_date: "2019-08-01",
		language: "Arabic",
		political_leaning: "unknown",
		lyric_sample: {
			original_language: "ar",
			arabic: "هذا بعْد ما انتهى الاجتياح",
			hebrew: "זה היה אחרי שהפלישה הסתיימה",
			english_translation: "This was after the incursion ended",
		},
		context: {
			en: "A story about a stolen scooter turns into a memory of disorder after a military incursion. The UN documented the Israeli army’s 2002 incursion into Ramallah during the Second Intifada; the song itself does not date the memory.",
			he: "סיפור על קטנוע שנגנב הופך לזיכרון של אי־סדר אחרי פלישה צבאית. האו״ם תיעד את כניסת הצבא הישראלי לרמאללה ב־2002 במהלך האינתיפאדה השנייה; השיר עצמו אינו מציין מתי התרחש הזיכרון.",
			sources: [
				{
					url: "https://www.un.org/unispal/document/auto-insert-187399/",
					en: "UN report on military incursions in the West Bank",
					he: "דו״ח האו״ם על כניסת כוחות צבא לגדה המערבית",
				},
			],
		},
		links: {
			lyrics: "https://haykal.bandcamp.com/track/haykal-vespa",
			song_info: "https://music.apple.com/us/album/vespa-single/1475082527",
		},
	},
	{
		name: "Tatreez (تطريز)",
		artist: "Haykal (هيكل)",
		published_date: "2019-12",
		language: "Arabic",
		political_leaning: "unknown",
		lyric_sample: {
			original_language: "ar",
			arabic: "عمو جندي قنبلتك ريحتها بتقتل",
			hebrew: "דוד חייל, הריח של הפצצה שלך הורג",
			english_translation: "Uncle soldier, the smell of your bomb kills",
		},
		context: {
			en: "The rapper addresses a soldier just after contrasting a West Bank identity with how someone in Gaza might hear him. UN reporting documents restrictions on travel out of Gaza in 2019; the lyric does not identify a particular soldier or strike.",
			he: "הראפר פונה לחייל מיד אחרי שהוא מעמת את זהותו כאדם מהגדה עם האופן שבו מישהו בעזה עשוי לשמוע אותו. האו״ם תיעד מגבלות על היציאה מעזה ב־2019; השורה אינה מזהה חייל או תקיפה מסוימים.",
			sources: [
				{
					url: "https://www.ochaopt.org/content/gaza-strip-access-and-movement-april-2019",
					en: "UN reporting on Gaza access and movement in 2019",
					he: "תיעוד האו״ם על גישה ותנועה מעזה ב־2019",
				},
			],
		},
		links: {
			lyrics:
				"https://azlyrics.biz/h/haykal-%d9%87%d9%8a%d9%92%d9%83%d9%84-lyrics/haykal-%d9%87%d9%8a%d9%92%d9%83%d9%84-tatreez-%d8%aa%d8%b7%d8%b1%d9%8a%d8%b2-lyrics/",
			song_info: "https://haykal.bandcamp.com/track/tatreez",
		},
	},
	{
		name: "Sot Ramallah (صوت رام الله)",
		artist: "Haykal (هيكل)",
		published_date: "2019-12",
		language: "Arabic",
		political_leaning: "unknown",
		lyric_sample: {
			original_language: "ar",
			arabic: "أوسلو ، انتفاضة ، اجتياح ، فلتان",
			hebrew: "אוסלו, אינתיפאדה, פלישה, התפרקות הסדר",
			english_translation: "Oslo, intifada, incursion, breakdown of order",
		},
		context: {
			en: "Haykal names Oslo, an intifada and an incursion in quick succession, recalling the upheavals that shaped his generation in Ramallah. A UN report documents the Israeli army’s 2002 entry into the city; the song voices disillusionment without laying out a political program.",
			he: "היכל מונה ברצף את אוסלו, האינתיפאדה והפלישה, ונזכר בטלטלות שעיצבו את דורו ברמאללה. דו״ח האו״ם מתעד את כניסת הצבא הישראלי לעיר ב־2002; השיר מבטא אכזבה בלי להציג תוכנית מדינית.",
			sources: [
				{
					url: "https://www.un.org/unispal/document/auto-insert-187399/",
					en: "UN report on the 2002 incursion into Ramallah",
					he: "דו״ח האו״ם על הכניסה לרמאללה ב־2002",
				},
			],
		},
		links: {
			lyrics:
				"https://azlyrics.biz/h/haykal-%d9%87%d9%8a%d9%92%d9%83%d9%84-lyrics/haykal-%d9%87%d9%8a%d9%92%d9%83%d9%84-sot-ramallah-%d8%b5%d9%88%d8%aa-%d8%b1%d8%a7%d9%85-%d8%a7%d9%84%d9%84%d9%87-lyrics/",
			song_info: "https://haykal.bandcamp.com/track/sot-ramallah",
		},
	},
] satisfies FileSongList;
