type Localized = { en: string; he: string };

export const responseStart = "2023-10-07";

type ResponseRelease = {
	title: Localized;
	artist: Localized;
	date: string;
	description: Localized;
	recording: string;
	source: string;
};

export const responseReleases: ResponseRelease[] = [
	{
		title: { en: "Winter ’23", he: "חורף 23" },
		artist: { en: "Odeya & E-Z", he: "אודיה ואיזי" },
		date: "2023-10-22",
		description: {
			en: "Revisits the title of ‘Winter ’73’ in a song written in response to the October 7 attacks.",
			he: "מחווה ל״חורף 73״ בשיר שנכתב בעקבות מתקפת שבעה באוקטובר.",
		},
		recording: "https://www.youtube.com/watch?v=opz9Kn2i8Fs",
		source: "https://www.kan.org.il/content/kan-news/culture/578964/",
	},
	{
		title: { en: "Rajieen", he: "راجعين" },
		artist: {
			en: "25 artists from the Middle East and North Africa",
			he: "25 אמנים מהמזרח התיכון ומצפון אפריקה",
		},
		date: "2023-10-31",
		description: {
			en: "A charity single responding to the war in Gaza and raising funds for the Palestine Children’s Relief Fund.",
			he: "סינגל צדקה בתגובה למלחמה בעזה, שנועד לגייס כספים לקרן הסיוע לילדי פלסטין.",
		},
		recording: "https://www.youtube.com/watch?v=Buf2ksKl358",
		source:
			"https://www.thenationalnews.com/arts-culture/music-stage/2023/10/31/rajieen-palestine-song/",
	},
	{
		title: { en: "Noam’s Song 2", he: "השיר של נעם 2" },
		artist: { en: "Maor Ashkenazi & Noam Cohen", he: "מאור אשכנזי ונעם כהן" },
		date: "2023-11-12",
		description: {
			en: "Noam Cohen recounts surviving the attack on the Nova music festival.",
			he: "נעם כהן מספר איך שרד את המתקפה בפסטיבל נובה.",
		},
		recording: "https://www.youtube.com/watch?v=7jH3beTrW44",
		source: "https://timeout.co.il/השיר-של-נעם-2/",
	},
	{
		title: { en: "Harbu Darbu", he: "חרבו דרבו" },
		artist: { en: "Ness & Stilla", he: "נס וסטילה" },
		date: "2023-11-14",
		description: {
			en: "The duo’s drill single names Israeli military units fighting in the war.",
			he: "סינגל הדריל של הצמד מזכיר יחידות צה״ל שנלחמו במלחמה.",
		},
		recording: "https://www.youtube.com/watch?v=1rk3n9V-aQs",
		source:
			"https://www.timesofisrael.com/hip-hop-war-anthem-reaches-number-one-in-israel/",
	},
	{
		title: { en: "Combat Shock", he: "הלם קרב" },
		artist: { en: "Static", he: "סטטיק" },
		date: "2023-12-11",
		description: {
			en: "Static writes from the perspective of a soldier fighting in Gaza, drawing on the experience of someone close to him.",
			he: "סטטיק כותב מנקודת מבטו של לוחם בעזה, בהשראת החוויות של אדם קרוב אליו.",
		},
		recording: "https://music.apple.com/il/song/הלם-קרב/1719965892?l=he",
		source: "https://www.ynet.co.il/entertainment/article/b1x3dh4ut",
	},
	{
		title: { en: "Once Again", he: "עוד פעם" },
		artist: { en: "Cohen & Avri G", he: "כהן ואברי ג׳י" },
		date: "2024-02-09",
		description: {
			en: "The single remembers those who fell at Nova and dedicates a verse to fighters in Gaza and the territories.",
			he: "הסינגל זוכר את הנופלים בנובה ומקדיש בית ללוחמים בעזה ובשטחים.",
		},
		recording:
			"https://music.apple.com/il/album/%D7%A2%D7%95%D7%93-%D7%A4%D7%A2%D7%9D/1729583523?i=1729583528&uo=4",
		source: "https://lyricsweb.com/song/cohen/cohen-od-paam",
	},
];

export function daysSinceResponseStart(date: string) {
	return (Date.parse(date) - Date.parse(responseStart)) / 86_400_000;
}

// Sums of the first 13 consecutive weekly Israel chart rows, beginning with
// the week of each single's release. The per-track source contains those rows.
export const popularityWindowWeeks = 13;

export const nessAndStillaChart = [
	{
		title: { en: "Towers", he: "מגדלים" },
		streams: 4_837_306,
		numberOneWeeks: 4,
		trackId: "5nYFRLTLrqiETyy6LUPfhQ",
	},
	{
		title: { en: "Bumpers", he: "באמפרים" },
		streams: 4_780_062,
		numberOneWeeks: 4,
		trackId: "3FihyZ7YA7vrNiSUfWww10",
	},
	{
		title: { en: "Harbu Darbu", he: "חרבו דרבו" },
		streams: 3_909_482,
		numberOneWeeks: 4,
		trackId: "6IVIMUcrykPBQqWVA0g7zw",
		isConflictResponse: true,
	},
	{
		title: { en: "Small Bag", he: "תיק קטן" },
		streams: 3_735_751,
		numberOneWeeks: 7,
		trackId: "3mCCFs2hdDM2mObzARzxOg",
	},
];

type Collaboration = {
	year: number;
	title: Localized;
	artists: Localized[];
	description: Localized;
	recording: string;
	source: string;
};

export const featuredCollaborations: Collaboration[] = [
	{
		year: 2001,
		title: { en: "Summit Meeting", he: "ועידת פסגה" },
		artists: [
			{ en: "Sagol 59", he: "סגול 59" },
			{ en: "Shaanan Streett", he: "שאנן סטריט" },
			{ en: "Tamer Nafar", he: "תאמר נפאר" },
		],
		description: {
			en: "A Hebrew and Arabic single that brought together Sagol 59, Hadag Nahash’s Shaanan Streett, and DAM’s Tamer Nafar during the Second Intifada.",
			he: "סינגל בעברית ובערבית שחיבר בין סגול 59, שאנן סטריט מהדג נחש ותאמר נפאר מדאם בתקופת האינתיפאדה השנייה.",
		},
		recording: "https://soundcloud.com/sagol59/sagol-59-ft-shaanan-streett",
		source: "https://stereo-ve-mono.com/36",
	},
	{
		year: 2019,
		title: { en: "No Place Like Jaffa", he: "אין כמו יפו" },
		artists: [{ en: "System Ali", he: "סיסטם עאלי" }],
		description: {
			en: "System Ali, a multilingual Jewish-Palestinian hip-hop collective, raps about Jaffa in Hebrew and Arabic.",
			he: "סיסטם עאלי, קולקטיב היפ־הופ יהודי־פלסטיני רב־לשוני, עושה ראפ על יפו בעברית ובערבית.",
		},
		recording: "https://www.youtube.com/watch?v=SAdYoHf6Ivc",
		source: "https://www.netaweiner.com/about",
	},
	{
		year: 2025,
		title: { en: "ISMA", he: "ISMA" },
		artists: [
			{ en: "Neta Weiner", he: "נטע וינר" },
			{ en: "Samira Saraya", he: "סמירה סרייה" },
			{ en: "Hoyah", he: "Hoyah" },
		],
		description: {
			en: "System Ali founder Neta Weiner joined vocalist Samira Saraya and producer Hoyah in Berlin to make this multilingual protest single.",
			he: "נטע וינר, ממייסדי סיסטם עאלי, חבר בברלין לזמרת סמירה סרייה ולמפיק Hoyah ליצירת סינגל המחאה הרב־לשוני.",
		},
		recording: "https://open.spotify.com/album/0xA7UMLvdyGxTGgGmH6TTJ",
		source: "https://netaweiner.bandcamp.com/track/isma",
	},
];
