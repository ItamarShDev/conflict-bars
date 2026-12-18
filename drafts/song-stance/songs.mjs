// Editorial examples copied from the file-backed catalog; no artist-affiliation
// map is imported. Interpretations below are proposals, not catalog migrations.
export const songs = [
	{
		id: "shalom",
		recordingCredits: { en: "Hadag Nahash", he: "הדג נחש" },
		year: "2000",
		artist: "Hadag Nahash · הדג נחש",
		scene: "israeli",
		stance: "left",
		evidence: "direct",
		title: { en: "Shalom Salaam Peace", he: "שלום סלאם פיס" },
		theme: { en: "Peace / anti-war", he: "שלום / התנגדות למלחמה" },
		original:
			"אף אחד לא רוצה למות אבל אם כבר חיבים / אז לא עדיף בליוייס במקום במדים",
		originalLang: "he",
		translation: {
			en: "Nobody wants to die, but if we must / isn't it better in Levi's than in uniform.",
			he: "אף אחד לא רוצה למות אבל אם כבר חיבים / אז לא עדיף בליוייס במקום במדים",
		},
		explanation: {
			en: "The contrast between civilian clothes and military uniform, in a refrain calling for peace, supports an anti-war reading of this 2000 track rather than a claim about the band's beliefs.",
			he: "הניגוד בין בגדים אזרחיים למדים, בפזמון שקורא לשלום, תומך בקריאה אנטי־מלחמתית של השיר משנת 2000 — לא בקביעה על אמונות הלהקה.",
		},
		context: {
			en: "The catalog dates this trilingual peace anthem to 2000; the excerpt speaks about military death without identifying a particular operation.",
			he: "הקטלוג מתארך את המנון השלום התלת־לשוני לשנת 2000; הקטע עוסק במוות במדים בלי לזהות מבצע מסוים.",
		},
		boundary: {
			en: "Proposed left / dovish reading in Israeli conflict discourse. It does not identify a party or the artist's private views.",
			he: "קריאה מוצעת כשמאל / יוניות בשיח הסכסוך הישראלי. היא אינה מזהה מפלגה או השקפה פרטית של האמן.",
		},
		lyrics: "https://genius.com/Hadag-nahash-shalom-salaam-peace-lyrics",
		recording: "https://www.youtube.com/watch?v=O4EaIYnsk4k",
		sceneSource: "https://en.wikipedia.org/wiki/Hadag_Nahash",
		catalog: "data/hadag-nahash/2000s.ts",
	},
	{
		id: "stickers",
		recordingCredits: {
			en: "Hadag Nahash with Ahuva Ozeri (linked version)",
			he: "הדג נחש עם אהובה עוזרי (הגרסה המקושרת)",
		},
		year: "2004",
		artist: "Hadag Nahash · הדג נחש",
		scene: "israeli",
		stance: "unclear",
		evidence: "mixed",
		title: { en: "The Sticker Song", he: "שירת הסטיקר" },
		theme: { en: "Competing political voices", he: "קולות פוליטיים סותרים" },
		original:
			'דור שלם דורש שלום / תנו לצה"ל לנצח / עם חזק עושה שלום / תנו לצה"ל לכסח',
		originalLang: "he",
		translation: {
			en: "A whole generation demands peace / Let the IDF win / A strong nation makes peace / Let the IDF crush them.",
			he: 'דור שלם דורש שלום / תנו לצה"ל לנצח / עם חזק עושה שלום / תנו לצה"ל לכסח',
		},
		explanation: {
			en: "Because the 2004 song juxtaposes opposing bumper-sticker slogans, quoting one slogan as the song's own position would mistake a collected voice for an endorsement.",
			he: "השיר משנת 2004 מציב סיסמאות סטיקרים מנוגדות זו לצד זו; קריאת סיסמה אחת כעמדת השיר תבלבל בין קול מצוטט לבין הבעת תמיכה.",
		},
		context: {
			en: "A collage of Israeli political slogans, not a manifesto spoken in one consistent voice. Compare it with the same band's 2000 track.",
			he: "קולאז׳ של סיסמאות פוליטיות ישראליות, ולא מניפסט בקול עקבי אחד. אפשר להשוות לשיר של אותה להקה משנת 2000.",
		},
		boundary: {
			en: "Unclear is not centrist. Opposing quoted voices do not establish a middle position, and this is not evidence that the band changed its views.",
			he: "לא ברור אינו מרכז. קולות מצוטטים מנוגדים אינם מוכיחים עמדת אמצע, ואינם מעידים שהלהקה שינתה את השקפתה.",
		},
		lyrics:
			"https://www.tab4u.com/lyrics/songs/1242_%D7%94%D7%93%D7%92_%D7%A0%D7%97%D7%A9_-_%D7%A9%D7%99%D7%A8%D7%AA_%D7%94%D7%A1%D7%98%D7%99%D7%A7%D7%A8.html",
		recording: "https://www.youtube.com/watch?v=QflL6R2-k-8",
		sceneSource: "https://en.wikipedia.org/wiki/Hadag_Nahash",
		catalog: "data/hadag-nahash/2000s.ts",
	},
	{
		id: "divide",
		recordingCredits: {
			en: "Subliminal & HaTzel featuring Sivan (linked version; the excerpt's voice is not attributed)",
			he: "סאבלימינל והצל מארחים את סיוון (הגרסה המקושרת; אין ייחוס של קול הקטע לאדם מסוים)",
		},
		year: "2002",
		artist: "Subliminal · סאבלימינל",
		scene: "israeli",
		stance: "right",
		evidence: "direct",
		title: { en: "Divide and Rule", he: "הפרד ומשול" },
		theme: {
			en: "Security / existential-threat framing",
			he: "ביטחון / מסגור כאיום קיומי",
		},
		original: "אויבי מאוחדים רוצים להשמידי / אנחנו מניקים ומחמשים את השונאים",
		originalLang: "he",
		translation: {
			en: "My enemies are united and want to destroy me / and we nurse and arm those who hate us.",
			he: "אויבי מאוחדים רוצים להשמידי / אנחנו מניקים ומחמשים את השונאים",
		},
		explanation: {
			en: "The speaker frames the conflict as an existential threat and assistance as arming enemies, supporting a hawkish reading of this 2002 song during the Second Intifada.",
			he: "הדובר מציג את הסכסוך כאיום קיומי ואת הסיוע כחימוש אויבים, באופן שתומך בקריאה ניצית של השיר משנת 2002 בתקופת האינתיפאדה השנייה.",
		},
		context: {
			en: "The catalog places the release in the Second Intifada. The label describes this lyric's conflict framing, not a permanent label for Subliminal.",
			he: "הקטלוג ממקם את ההוצאה בתקופת האינתיפאדה השנייה. הסיווג מתאר את מסגור הסכסוך במילים האלה, ולא תווית קבועה לסאבלימינל.",
		},
		boundary: {
			en: "Proposed right / hawkish reading, not a claim of party membership or support for every military policy.",
			he: "קריאה מוצעת כימין / ניציות, לא טענה לחברות במפלגה או לתמיכה בכל מדיניות צבאית.",
		},
		lyrics:
			"https://lyrics.lol/artist/10624-subliminal/lyrics/2901764-hafred-ve-meshol",
		recording: "https://www.youtube.com/watch?v=AhMz6cM25C8",
		sceneSource: "https://en.wikipedia.org/wiki/Subliminal_(rapper)",
		catalog: "data/subliminal/2000s.ts",
	},
	{
		id: "tofan",
		recordingCredits: { en: "MC Adam", he: "MC Adam · אם סי אדם" },
		year: "2012-06-23",
		artist: "MC Adam · إم سي آدم",
		scene: "palestinian",
		stance: "outside",
		evidence: "limited",
		title: { en: "My Exile from Home", he: "גלותי מהמולדת · غربتي عن الوطن" },
		theme: {
			en: "Palestinian belonging / exile",
			he: "שייכות פלסטינית / גלות",
		},
		original: "لكل واحد حابب يسيب فلسطين",
		originalLang: "ar",
		translation: {
			en: "To anyone who wants to leave Palestine.",
			he: "לכל מי שרוצה לעזוב את פלסטין.",
		},
		explanation: {
			en: "The address to people considering leaving Palestine poses a belonging/exile question rather than an Israeli dove/hawk policy choice, so the draft places this subject—not the performer's identity—outside that axis.",
			he: "הפנייה למי ששוקלים לעזוב את פלסטין מציגה שאלה של שייכות וגלות ולא בחירה במדיניות ישראלית יונית או ניצית, ולכן הטיוטה מסמנת את הנושא — לא את זהות המבצע — כמחוץ לציר הזה.",
		},
		context: {
			en: "The Tofan Gaza archive prints the surrounding text about leaving home, regret and occupation and links the MC Adam recording dated June 23, 2012. The archive heading is not a co-performer credit; the excerpt names no faction.",
			he: "ארכיון Tofan Gaza מציג את המילים הסובבות על עזיבת הבית, חרטה וכיבוש ומקשר להקלטת MC Adam מ־23 ביוני 2012. כותרת הארכיון אינה קרדיט למבצע נוסף; הקטע אינו מזכיר ארגון פוליטי.",
		},
		boundary: {
			en: "Outside this axis ≠ apolitical. Belonging/exile is the evidenced question here; the label is not a fallback for missing lyrics or a consequence of being Palestinian or from Gaza. Fuller lyrics that address Israeli dove/hawk policy could change this provisional reading. No settlement position, PLO membership or other faction affiliation is asserted.",
			he: "מחוץ לציר אינו א־פוליטי. שייכות וגלות הן השאלה הנתמכת כאן; הסיווג אינו ברירת מחדל למילים חסרות ואינו תוצאה של זהות פלסטינית או מוצא מעזה. מילים נוספות העוסקות במדיניות ישראלית יונית או ניצית עשויות לשנות את הקריאה הזמנית. אין כאן קביעה על עמדה לגבי הסדר מדיני, חברות באש״ף או שיוך לארגון אחר.",
		},
		lyrics: "https://iremam-base.cnrs.fr/gaza_rap/tofangaza.htm",
		recording: "https://www.youtube.com/watch?v=enGqBVQyrzk",
		sceneSource: "https://iremam-base.cnrs.fr/gaza_rap/tofangaza.htm",
		catalog: "data/tofan-gaza/2010s.ts",
	},
	{
		id: "tarek",
		recordingCredits: {
			en: "Tarek Faifty / tarek vf",
			he: "טארק פיפטי / tarek vf",
		},
		year: "2016-07-18",
		artist: "Tarek Faifty · طارق فيفتي",
		scene: "palestinian",
		stance: "outside",
		evidence: "limited",
		title: { en: "Strip of Death", he: "רצועת המוות · قطاع الموت" },
		theme: { en: "Local governance / corruption", he: "ממשל מקומי / שחיתות" },
		original: "وبقعت الفساد منتشرة عنا هان في كل مكان",
		originalLang: "ar",
		translation: {
			en: "And the stain of corruption is everywhere around us.",
			he: "וכתם השחיתות נמצא אצלנו בכל מקום.",
		},
		explanation: {
			en: "The line's local-corruption criticism cuts across Israeli dove/hawk positions, so the draft places this subject—not the performer's identity—outside that axis.",
			he: "הביקורת בשורה על שחיתות מקומית חוצה עמדות יוניות וניציות בישראל, ולכן הטיוטה מסמנת את הנושא — לא את זהות המבצע — כמחוץ לציר הזה.",
		},
		context: {
			en: "The Gaza track also invokes the blockade in its chorus, according to the catalog; criticism of local governance is not evidence of faction membership.",
			he: "לפי הקטלוג, השיר העזתי מזכיר גם את המצור בפזמון; ביקורת על ממשל מקומי אינה ראיה לחברות בארגון.",
		},
		boundary: {
			en: "‘Outside’ describes a different political question—accountability for local corruption—not insufficient evidence of an Israeli dove/hawk position. The excerpt leaves settlement policy and faction affiliation unassessed; those unknowns are not the reason for this label. The same subject would get this provisional reading regardless of the performer's identity; fuller lyrics addressing Israeli dove/hawk policy would require reassessment.",
			he: "׳מחוץ לציר׳ מתאר שאלה פוליטית אחרת — אחריות לשחיתות מקומית — ולא חוסר ראיות לעמדה יונית או ניצית בישראל. הקטע אינו מאפשר להעריך מדיניות לגבי הסדר מדיני או שיוך ארגוני; הפרטים החסרים האלה אינם הסיבה לסיווג. אותו נושא היה מקבל את הקריאה הזמנית הזאת בלי קשר לזהות המבצע; מילים נוספות העוסקות במדיניות ישראלית יונית או ניצית יחייבו בחינה מחדש.",
		},
		lyrics: "https://soundcloud.com/tarek-vf/l582bg6bvgkk",
		sceneSource:
			"https://iremam-base.cnrs.fr/gaza_rap/gaza_rap16.htm#fire_music",
		catalog: "data/tarek-faifty/2010s.ts",
	},
	{
		id: "system",
		recordingCredits: { en: "System Ali", he: "סיסטם עאלי" },
		audioEvidence: true,
		year: "2019-09-01",
		artist: "System Ali · סיסטם עלי",
		scene: "collaborative",
		stance: "left",
		evidence: "direct",
		title: { en: "Let My People Go", he: "שלח נא" },
		theme: { en: "Refusal of retaliatory war", he: "סירוב למלחמת נקם" },
		original: "לא בשמי תלחמו עוד מלחמת נקם",
		originalLang: "he",
		translation: {
			en: "Do not fight another war of revenge in my name.",
			he: "לא בשמי תלחמו עוד מלחמת נקם.",
		},
		explanation: {
			en: "The line explicitly refuses another war of revenge, supporting a bounded anti-retaliatory-war reading without attributing the voice or private beliefs to an individual performer.",
			he: "השורה מסרבת במפורש למלחמת נקם נוספת, באופן שתומך בקריאה תחומה נגד מלחמת נקם בלי לייחס את הקול או אמונות אישיות למבצע מסוים.",
		},
		context: {
			en: "A multilingual Jaffa collective. The linked Bandcamp track page credits System Ali and dates the album September 1, 2019; the exact quoted line is audible at 0:30. No individual voice is identified here.",
			he: "הרכב רב־לשוני מיפו. עמוד השיר המקושר בבנדקמפ נותן קרדיט לסיסטם עאלי ומתארך את האלבום ל־1 בספטמבר 2019; השורה המצוטטת נשמעת ב־0:30. אין כאן זיהוי של קול מסוים.",
		},
		boundary: {
			en: "Refusing retaliatory war does not establish opposition to all war. A collective can have a proposed song reading, but collaboration does not imply shared nationality, faction membership or identical beliefs.",
			he: "סירוב למלחמת נקם אינו מוכיח התנגדות לכל מלחמה. גם לשיר של הרכב אפשר להציע קריאה, אך שיתוף פעולה אינו מעיד על לאום משותף, חברות בארגון או אמונות זהות.",
		},
		lyrics: "https://levgroupmedia.bandcamp.com/track/--16",
		sceneSource: "https://he.wikipedia.org/wiki/סיסטם_עאלי",
		catalog: "data/system-ali/2010s.ts",
	},
];
