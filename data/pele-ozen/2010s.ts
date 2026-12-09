import type { FileSongList } from "../../timeline/types";

export const peleOzen2010s = [
	{
		name: "כאוס (Chaos)",
		artist: "Pele Ozen (פלא אוזן)",
		collaborators: ["Avri G (אברי ג׳י)"],
		published_date: "2018-06-30",
		political_leaning: "unknown",
		language: "Hebrew",
		lyric_sample: {
			original_language: "he",
			hebrew: "טילים עפים מעל הראש אני אמור להיות רגוע?",
			english_translation:
				"Rockets are flying overhead; am I supposed to stay calm?",
		},
		context: {
			en: "Overhead rockets and Iron Dome evoke the Israeli experience of rocket fire during the 2018 Gaza escalation. Avri G criticizes leaders who send others into battle and urges listeners to stop fighting. Spotify dates the EP to June 30; Bandcamp lists its edition on October 14.",
			he: "הרקטות מעל הראש וכיפת ברזל מזכירות את חוויית הירי בישראל בזמן ההסלמה בעזה ב־2018. אברי ג׳י מבקר מנהיגים ששולחים אחרים לקרב וקורא להפסיק להילחם. ספוטיפיי מתארכת את המיני־אלבום ל־30 ביוני; בבנדקאמפ מופיע 14 באוקטובר.",
			sources: [
				{
					url: "https://www.ochaopt.org/content/protection-civilians-report-3-16-july-2018",
					en: "UN OCHA: Israeli-Gaza escalation in July 2018",
					he: "או״ם: ההסלמה בין ישראל לעזה ביולי 2018",
				},
			],
		},
		links: {
			lyrics: "https://pelerekordz.bandcamp.com/track/chaos",
			song_info: "https://open.spotify.com/album/3n5gOlgdj0w43p1dVM9sv2",
		},
	},
] satisfies FileSongList;
