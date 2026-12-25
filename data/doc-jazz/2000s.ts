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
	{
		name: "Closure (War Crimes)",
		artist: "Doc Jazz",
		language: "English",
		published_date: "2008",
		political_leaning: "unknown",
		lyric_sample: {
			original_language: "en",
			hebrew:
				"סגור את הגבול בפקודה שנועדה לחנוק / סגור את אספקת החמצן ואז שב וחכה",
			english_translation:
				"Close the border with an order to suffocate / Close the oxygen supply and then sit and wait",
		},
		context: {
			he: "המילים סופרות סגירת גבולות, כבישים, אתרים קדושים ומוסדות חינוך, והפזמון מציג את הסגירה כפוגעת גם בסוגר וכמסתיימת במבוי סתום. הקטלוג של דוק ג׳אז מתארך את האלבום inSURGency ל־2008, בעוד Antiwar Songs כותב 2007; כאן נרשמה השנה לפי קטלוג האמן.",
			en: "The lyrics enumerate the closure of borders, roads, holy sites and educational institutions, while the chorus presents that closure as harming the closer as well and ending in a dead end. Doc Jazz’s catalog dates the album inSURGency to 2008, while Antiwar Songs labels it 2007; the artist’s catalog year is used here.",
			sources: [
				{
					url: "https://www.docjazz.com/songs-doc-jazz/",
					he: "קטלוג האלבומים באתר של דוק ג׳אז, המתארך את inSURGency ל־2008",
					en: "Doc Jazz’s album catalog, dating inSURGency to 2008",
				},
				{
					url: "https://www.antiwarsongs.org/canzone.php?id=8544&lang=en",
					he: "מילים ומטא־דאטה של האלבום באתר Antiwar Songs",
					en: "Lyrics and album metadata at Antiwar Songs",
				},
			],
		},
		links: {
			lyrics: "https://www.antiwarsongs.org/canzone.php?id=8544&lang=en",
			song_info:
				"https://www.soundclick.com/track/5943692/doc-jazz/closure-war-crimes",
		},
	},
	{
		name: "Break the Silence",
		artist: "Doc Jazz",
		language: "English",
		published_date: "2008-03-11",
		political_leaning: "unknown",
		lyric_sample: {
			original_language: "en",
			hebrew: "והאנשים חסרי הבושה העומדים מן הצד / בחטא השתיקה שותפים לרצח עם",
			english_translation:
				"And the shameless people standing on the side / By the crime of silence complicit in a genocide",
		},
		context: {
			he: "השיר קושר שתיקה לשותפות ברצח עם ומזכיר במפורש את עזה ופלסטין. הקליפ הופץ ב־11 במרץ 2008 אחרי שסגן שר הביטחון מתן וילנאי השתמש במילה ״שואה״ בהקשר של עזה; דובריו הבהירו אז שהתכוון לאסון ולא לרצח עם.",
			en: "The song links silence to complicity in genocide and explicitly names Gaza and Palestine. The video was circulated on March 11, 2008, after Deputy Defense Minister Matan Vilnai used the Hebrew word “shoah” in relation to Gaza; his spokespeople said he meant disaster rather than genocide.",
			sources: [
				{
					url: "https://www.indymedia.org.uk/en/2008/03/393451.html",
					he: "הודעת ההפצה של הקליפ מ־11 במרץ 2008, המזהה אותו כהיפ־הופ",
					en: "The video’s March 11, 2008 circulation post, identifying it as hip-hop",
				},
				{
					url: "http://news.bbc.co.uk/2/hi/middle_east/7270650.stm",
					he: "דיווח ה־BBC על דברי וילנאי וההבהרות להם",
					en: "BBC report on Vilnai’s remark and the subsequent clarifications",
				},
			],
		},
		links: {
			lyrics: "https://www.antiwarsongs.org/canzone.php?id=8559&lang=en",
			song_info: "https://www.indymedia.org.uk/en/2008/03/393451.html",
			youtube: "https://www.youtube.com/watch?v=xnZPOVHwKoU",
		},
	},
] satisfies FileSongList;
