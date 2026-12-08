import type { FileSong } from "../../timeline/types";

export const gido2020s = [
	{
		name: "ההמרה (HaHamara / The Conversion)",
		artist: "Gido (גידו)",
		language: "Hebrew",
		published_date: "2022-02-18",
		political_leaning: "unknown",
		lyric_sample: {
			original_language: "he",
			hebrew: "אמצע הלילה בעזה קר\nאנחנו באולפן החם עושים אוואנט - ראפ",
			english_translation:
				"It’s cold in Gaza in the middle of the night;\nwe’re in the warm studio making avant-rap.",
		},
		context: {
			he: "גידו מציב זה מול זה לילה קר בעזה ואולפן הקלטות חם, ואז אומר שנולד ב״צד הנכון של הגדר״. הפער בתנאים משני צדי הגבול משולב בסיפור ההתאסלמות הבדיוני של האלבום. השיר אינו מציין אירוע מסוים ואינו מציע הסדר מדיני.",
			en: "Gido contrasts a cold night in Gaza with the warmth of his recording studio, then says he was born on the “right side of the fence.” The contrast makes the different conditions on either side of the boundary part of the EP’s fictional conversion story. The track does not name a specific incident or propose a political settlement.",
			sources: [
				{
					url: "https://www.kzradio.net/magazine/news/44621",
					he: "קונספט האלבום ברדיו הקצה",
					en: "KZradio on the EP’s concept",
				},
				{
					url: "https://www.unocha.org/publications/report/occupied-palestinian-territory/gaza-strip-escalation-hostilities-10-21-may-2021",
					he: "רקע: ההסלמה בעזה במאי 2021",
					en: "Background: May 2021 escalation in Gaza",
				},
			],
		},
		links: {
			lyrics: "https://gidotherapper.bandcamp.com/track/--41",
			song_info: "https://www.qobuz.com/us-en/album/-gido/qtxxucfe2e1fb",
		},
	},
	{
		name: "כולכם נאצ*ם (Kulchem Natzim / You’re All Nazis)",
		artist: "Gido (גידו)",
		language: "Hebrew",
		published_date: "2022-02-18",
		political_leaning: "unknown",
		lyric_sample: {
			original_language: "he",
			hebrew: "מה אם אוריד לך את הבית בכח",
			english_translation: "What if I were to tear down your home by force?",
		},
		context: {
			he: "הבית מבקר את הפיכת מעצרו של מי שמכונה ״מחבל״ לבידור, ומבקש מהמאזינים לדמיין שהורסים להם את הבית. הדימויים מזכירים תיעוד של מעצרים והריסות בתים כענישה, שאותן תיעד משרד האו״ם לתיאום עניינים הומניטריים בגדה המערבית ב־2022. השיר אינו מזהה מקרה מסוים ואינו מציע הסדר מדיני.",
			en: "The verse criticizes treating a suspect’s arrest as entertainment and asks listeners to imagine their own home being torn down. Those images echo footage of arrests and the practice of punitive home demolitions that UN OCHA documented in the West Bank in 2022; the song does not identify a particular case or endorse a political settlement.",
			sources: [
				{
					url: "https://www.ochaopt.org/content/west-bank-demolitions-and-displacement-december-2022",
					he: "נתוני האו״ם על הריסות בתים בגדה המערבית ב־2022",
					en: "UN OCHA reporting on West Bank demolitions in 2022",
				},
			],
		},
		links: {
			lyrics: "https://gidotherapper.bandcamp.com/track/--43",
			song_info: "https://www.qobuz.com/us-en/album/-gido/qtxxucfe2e1fb",
		},
	},
] satisfies FileSong[];
