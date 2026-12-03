import type { FileSongList } from "../../timeline/types";

export const kallemi2020s = [
	{
		name: "One Day",
		artist: "Kallemi",
		published_date: "2025-11-21",
		language: "Arabic/English/Spanish",
		political_leaning: "unknown",
		lyric_sample: {
			original_language: "ar",
			arabic: "اننا للأرض وإليها راجعون",
			hebrew: "אנחנו שייכים לארץ ואליה נשוב",
			english_translation: "We belong to the land, and to it we shall return",
		},
		context: {
			en: "Written in Ramallah, the song moves from an individual longing for home to a collective promise to return. That line resonates with Palestinian displacement and return; the group describes the song more broadly as a reflection on migration across generations and does not specify a political settlement.",
			he: "השיר נכתב ברמאללה ועובר מגעגוע אישי לבית להבטחה משותפת לשוב. השורה מהדהדת את סוגיית העקירה והשיבה הפלסטינית; הלהקה מתארת את השיר כעיסוק רחב יותר בהגירה בין דורות ואינה מציגה הסדר מדיני.",
			sources: [
				{
					url: "https://www.shesaid.so/blog/2026/1/19/ounternational-transcultural-ensemble-kallemi",
					en: "Interview with Kallemi about the Ramallah residency",
					he: "ריאיון עם קלמי על תקופת העבודה ברמאללה",
				},
				{
					url: "https://www.un.org/unispal/about-the-nakba/",
					en: "UN overview of Palestinian displacement and return",
					he: "סקירת האו״ם על עקירה ושיבה פלסטינית",
				},
			],
		},
		links: {
			lyrics: "https://kallemi.bandcamp.com/track/one-day",
			song_info: "https://audiomack.com/kallemi/song/one-day-8252469",
		},
	},
] satisfies FileSongList;
