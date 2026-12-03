import type { FileSongList } from "../../timeline/types";

export const docJazz2000s = [
	{
		name: "Intifada",
		artist: "Doc Jazz",
		language: "English",
		published_date: "2007",
		political_leaning: "unknown",
		lyric_sample: {
			original_language: "en",
			hebrew: "רק לחיות את חייהם בשלום",
			english_translation: "Just to live their life in peace",
		},
		context: {
			he: "הפזמון מציב את הרצון לחיות בשלום לצד חוויית החיים תחת כיבוש. דוק ג׳אז כתב את השיר אחרי פרוץ האינתיפאדה השנייה; כאן מתועדת ההקלטה שיצאה באלבום Front Door Key ב־2007, ולא הקלטת הבית המוקדמת.",
			en: "The chorus sets the wish to live in peace against the experience of living under occupation. Doc Jazz wrote the song after the Second Intifada began; this entry is for the recording released on Front Door Key in 2007, not the earlier home recording.",
			sources: [
				{
					url: "https://www.un.org/unispal/timeline/",
					he: "ציר הזמן של האו״ם, ובו פרוץ האינתיפאדה השנייה",
					en: "UN timeline, including the start of the Second Intifada",
				},
			],
		},
		links: {
			lyrics: "https://www.docjazz.com/freesongintifada/",
			song_info: "https://www.docjazz.com/front-door-key-tenth-anniversary/",
		},
	},
] satisfies FileSongList;
