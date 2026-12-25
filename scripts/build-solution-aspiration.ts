import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import type { FileSong } from "../timeline/types";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");
const songsPath = join(root, "data/songs-generated.json");
const outputPath = join(root, "timeline/solution-aspiration.ts");
const cacheDir = join(root, ".cache");
const lyricsCachePath = join(cacheDir, "solution-lyrics-cache.json");
const classificationCachePath = join(
	cacheDir,
	"solution-classification-cache.json",
);

const USER_AGENT = "curl/8.0";
const FETCH_CONCURRENCY = 5;
const BATCH_SIZE = 6;
const MAX_LYRICS_CHARS = 12_000;
const REQUEST_DELAY_MS = 150;

const REVIEWED_ANNOTATIONS: Partial<
	Record<
		string,
		Omit<Classification, "id" | "key"> & {
			basis: EvidenceBasis;
			sourceUrl?: string;
		}
	>
> = {
	"ravid plotnik (רביד פלוטניק)::מדינת משטרה (medinat mishtara / police state)":
		{
			category: "no_clear_resolution",
			confidence: "high",
			basis: "full_lyrics",
			evidence: "כי שכחנו את אברה שם בעזה",
			sourceUrl:
				"https://hebrewerry.com/en/songs/2456-ravid-plotnik-%D7%A8%D7%91%D7%99%D7%93-%D7%A4%D7%9C%D7%95%D7%98%D7%A0%D7%99%D7%A7-medinat-mishtara-%D7%9E%D7%93%D7%99%D7%A0%D7%AA-%D7%9E%D7%A9%D7%98%D7%A8%D7%94",
			rationaleEn:
				"The song links policing, Salamsa and Avera in Gaza but does not propose terms for resolving the conflict.",
			rationaleHe:
				"השיר קושר משטרה, סלמסה ואברה בעזה אך אינו מציע תנאים לפתרון הסכסוך.",
		},
	"cohen & avri g (כהן ואברי ג׳י)::עוד פעם (od pa'am / once again)": {
		category: "peaceful_resolution",
		confidence: "medium",
		basis: "full_lyrics",
		evidence: "להביא שלום ולהציל את העולם",
		sourceUrl: "https://lyricsweb.com/song/cohen/cohen-od-paam",
		rationaleEn:
			"Alongside war imagery, the lyric explicitly says it is mobilized to bring peace, without specifying a political settlement.",
		rationaleHe:
			"לצד דימויי מלחמה, המילים אומרות שהדובר מגויס להביא שלום, בלי לפרט הסדר מדיני.",
	},
	"jimbo j (ג'ימבו ג')::עשיתי (asiti / i did)": {
		category: "no_clear_resolution",
		confidence: "high",
		basis: "full_lyrics",
		evidence: "עשיתי מעצר בחברון",
		sourceUrl: "https://lyricsweb.com/song/jimbo-j/jimbo-j-asiti",
		rationaleEn:
			"The military-service narrative names West Bank duty and the Lebanon War but does not express a preferred political resolution.",
		rationaleHe:
			"נרטיב השירות הצבאי מזכיר תפקידים בגדה ומלחמת לבנון אך אינו מביע פתרון מדיני מועדף.",
	},
	"palestinian rapperz (p.r.)::palestine, the challenge is ours (فلسطين والتحدي)":
		{
			category: "exclusive_or_opposed",
			confidence: "medium",
			basis: "full_lyrics",
			evidence: "راح نكوّن جيش جرار لنرجع الانتصار",
			sourceUrl:
				"https://lyricsweb.com/song/pr/pr-palestine-the-challenge-is-ours",
			rationaleEn:
				"The lyrics call for an army and victory against the Zionist enemy rather than a shared or negotiated resolution.",
			rationaleHe:
				"המילים קוראות להקמת צבא ולניצחון על האויב הציוני ולא לפתרון משותף או מדובר.",
		},
	"mwr::عشانك عربي (ashanak arabi / because i'm an arab)": {
		category: "peaceful_resolution",
		confidence: "medium",
		basis: "partial_lyrics",
		evidence: "why can't we be equal",
		sourceUrl: "https://lazyproduction-arabtunes.blogspot.com/2013/08/mwr.html",
		rationaleEn:
			"The documented translation explicitly asks for equality and a way to peace, without naming a two-state or other detailed settlement.",
		rationaleHe:
			"התרגום המתועד מבקש במפורש שוויון ודרך לשלום, בלי לנקוב בשתי מדינות או בהסדר מפורט אחר.",
	},
	"fawzi & smokaholic::fahem (فاهم)": {
		category: "no_clear_resolution",
		confidence: "high",
		basis: "full_lyrics",
		evidence: "مليان سنابل مزروع ألغام مرشوش آلام",
		sourceUrl: "https://bltnm.bandcamp.com/track/fahem",
		rationaleEn:
			"The verses invoke return, mines, bombs and fighting under occupation without proposing a political settlement.",
		rationaleHe:
			"הבתים מזכירים שיבה, מוקשים, פצצות ולחימה בצל הכיבוש בלי להציע הסדר מדיני.",
	},
	"shaanan streett & dj mesh::עיר במקלט (ir bemiklat / city in a shelter)": {
		category: "no_clear_resolution",
		confidence: "high",
		basis: "full_lyrics",
		evidence: "בזמן שאני כותב שורות מאה ואחד אחים ואחיות במנהרות",
		sourceUrl:
			"https://shironet.mako.co.il/artist?lang=1&prfid=933&type=lyrics&wrkid=65211",
		rationaleEn:
			"The protest lyric criticizes the government and invokes hostages without proposing terms for ending the conflict.",
		rationaleHe:
			"מילות המחאה מבקרות את הממשלה ומזכירות חטופים בלי להציע תנאים לסיום הסכסוך.",
	},
	"fawzi & al nather::arak (أراك)": {
		category: "insufficient_evidence",
		confidence: "low",
		basis: "unavailable",
		evidence: "",
		rationaleEn:
			"No authoritative lyric sheet was found, so the song’s position on a political resolution cannot be classified.",
		rationaleHe:
			"לא נמצאה גרסת מילים סמכותית, ולכן אין לסווג את עמדת השיר בנוגע להסדר מדיני.",
	},
	"kosha dillz::habaita (הביתה)": {
		category: "no_clear_resolution",
		confidence: "medium",
		basis: "catalog_excerpt",
		evidence: "habaita not for me and you / it's for us / habaita",
		sourceUrl: "https://open.spotify.com/track/3fCnkYB8fl0m5lrmaZlset",
		rationaleEn:
			"The verified hook frames the homecoming as collective, but the excerpt does not propose a political settlement.",
		rationaleHe:
			"הפזמון שאומת מציב את השיבה כמשהו קולקטיבי, אך הקטע אינו מציע הסדר מדיני.",
	},
	"vxodoo daddy::צפרדע במים רותחים (tzfardea bemayim rotchim / frog in boiling water)":
		{
			category: "no_clear_resolution",
			confidence: "medium",
			basis: "catalog_excerpt",
			evidence: "למה אני עושה מוזיקה במדינה שלא מחזירה חטופים?",
			sourceUrl:
				"https://www.mako.co.il/news-entertainment/2025_q3/Article-634b17d32a06891027.htm",
			rationaleEn:
				"The quoted line protests the failure to return hostages without expressing a preferred conflict resolution.",
			rationaleHe:
				"השורה המצוטטת מוחה על כך שהמדינה לא מחזירה חטופים בלי לבטא פתרון מועדף לסכסוך.",
		},
	"hatikva 6 (התקווה 6)::שווייה שווייה (shvoye shvoye)": {
		category: "no_clear_resolution",
		confidence: "medium",
		basis: "full_lyrics",
		evidence: "יש צד לאויב",
		rationaleEn:
			"The song hopes for a return to regular life without saying how the conflict should end.",
		rationaleHe: "השיר מייחל לחזרה לשגרה בלי לפרט כיצד לסיים את העימות.",
	},
	"el far3i (الفرعي)::احتواء (ihtiwaa)": {
		category: "no_clear_resolution",
		confidence: "medium",
		basis: "full_lyrics",
		evidence: 'عم بطالبوا بحدود ال "67"..و هذا طلب زهيد',
		rationaleEn:
			"The 1967 lines are presented as a demand made by others, not as the narrator’s proposed settlement.",
		rationaleHe: "קווי 1967 מוצגים כדרישה של אחרים ולא כהסדר שמציע הדובר.",
	},
	"el far3i (الفرعي)::في العتمة (fil atmeh / in the dark)": {
		category: "no_clear_resolution",
		confidence: "medium",
		basis: "full_lyrics",
		evidence: "قال كيف بتعيش إذا كل يوم بموت حبيبك",
		rationaleEn:
			"The song mourns loss and division without outlining a political settlement.",
		rationaleHe: "השיר מקונן על אובדן ופילוג בלי לפרט הסדר מדיני.",
	},
	"subliminal (סאבלימינל)::אם אתה איתי (מי יכול עלינו?!)": {
		category: "no_clear_resolution",
		confidence: "high",
		basis: "full_lyrics",
		evidence: "לא מוכנים לחזור יותר – לשישה באוקטובר.",
		rationaleEn:
			"The chorus calls for Israeli solidarity after October 7 rather than a particular end to the conflict.",
		rationaleHe:
			"הפזמון קורא ללכידות בחברה הישראלית אחרי 7 באוקטובר, ולא לדרך מסוימת לסיום הסכסוך.",
	},
	"belly (ahmad balshe)::crucifix": {
		category: "no_clear_resolution",
		confidence: "high",
		basis: "full_lyrics",
		evidence: "This one for my Palestinian brothers with the crucifix",
		rationaleEn:
			"The track emphasizes Palestinian Muslim–Christian solidarity under fire; it does not name a resolution.",
		rationaleHe:
			"השיר מדגיש סולידריות בין מוסלמים לנוצרים פלסטינים תחת אש, ואינו מציע פתרון לסכסוך.",
	},
	"yair shalom (יאיר שלום)::פאזל של אוקטובר (pazel shel october / october puzzle)":
		{
			category: "no_clear_resolution",
			confidence: "high",
			basis: "full_lyrics",
			evidence: "מלחמות באות כמו עונות",
			rationaleEn:
				"The narrator recounts the attack and survival without arguing for a specific outcome.",
			rationaleHe: "הדובר מתאר את המתקפה ואת ההישרדות בלי להציע פתרון מדיני.",
		},
	"ortega (أورتيغا)::2ahwe sade (قهوة سادة / plain coffee)": {
		category: "exclusive_or_opposed",
		confidence: "high",
		basis: "full_lyrics",
		evidence: "لاني للقدس راح اعود",
		rationaleEn:
			"The call to return to Jerusalem includes an appeal to take up arms, not a negotiated proposal.",
		rationaleHe: "הקריאה לשוב לירושלים כוללת פנייה לאחוז בנשק, ולא הצעה להסדר.",
	},
	"ortega (أورتيغا)::wein 3a ramallah (وين ع رام الله / which way to ramallah?)":
		{
			category: "no_clear_resolution",
			confidence: "high",
			basis: "full_lyrics",
			evidence: "مستوطنات في كل مكان بس إيماني بالله",
			rationaleEn:
				"Protests settlement building and asserts Palestinian attachment to Ramallah without laying out a political settlement.",
			rationaleHe:
				"מוחה על בניית התנחלויות ומדגיש את הזיקה הפלסטינית לרמאללה, בלי להציע הסדר מדיני.",
		},
	"ortega (أورتيغا)::inte melke (إنتِ ملكي / you are mine)": {
		category: "exclusive_or_opposed",
		confidence: "high",
		basis: "full_lyrics",
		evidence: "انتي حياتي انتي انتي فلسطين",
		rationaleEn:
			"The speaker acknowledges several religions’ links to Palestine but claims it as always his and always Islamic.",
		rationaleHe:
			"הדובר מכיר בזיקה של כמה דתות לפלסטין, אך מתאר אותה כשייכת לו ומוסלמית תמיד.",
	},
	"ortega (أورتيغا)::le2anhom palestinians (لأنهم فلسطينيين / because they’re palestinian)":
		{
			category: "no_clear_resolution",
			confidence: "high",
			basis: "full_lyrics",
			evidence: "نفسي اعيش بحرية انا مسالمة ماني جندية",
			rationaleEn:
				"The children ask for freedom and safety but do not set out a political arrangement.",
			rationaleHe: "הילדים מבקשים חופש וביטחון, אך אינם מציעים הסדר מדיני.",
		},
	"ortega (أورتيغا)::israel (إسرائيل)": {
		category: "no_clear_resolution",
		confidence: "high",
		basis: "full_lyrics",
		evidence: "انت مواطن انا لاجئ",
		rationaleEn:
			"Contrasts citizenship and refugee status and disputes control of Jerusalem without specifying a political arrangement.",
		rationaleHe:
			"מעמיד אזרחות מול מעמד פליט ומתנגד לשליטה בירושלים, בלי להציג הסדר מדיני.",
	},
	"ortega (أورتيغا)::el e7telal heek 3awadne (الاحتلال هيك عودني / the occupation made me this way)":
		{
			category: "no_clear_resolution",
			confidence: "high",
			basis: "full_lyrics",
			evidence: "بفصلونا عن بعض و هذا يلي حاليا حاصل",
			rationaleEn:
				"Condemns the barrier and restrictions without specifying a negotiated outcome.",
			rationaleHe: "מגנה את הגדר ואת ההגבלות, בלי להציע הסדר במשא ומתן.",
		},
	"ortega (أورتيغا)::virus-anta": {
		category: "no_clear_resolution",
		confidence: "high",
		basis: "full_lyrics",
		evidence: "انجاز بريطاني رعاية امريكيه",
		rationaleEn:
			"The verse attacks the origins of Israel but puts forward no future arrangement.",
		rationaleHe: "הבית תוקף את מקורות הקמתה של ישראל אך אינו מציג הסדר עתידי.",
	},
	"ortega (أورتيغا)::beite el tane (بيتي التاني / my second home)": {
		category: "no_clear_resolution",
		confidence: "high",
		basis: "full_lyrics",
		evidence: "فلسطين بيتي و سوريا بيتي الثاني رغم الاحتلال",
		rationaleEn:
			"Expresses shared hopes of return, without laying out borders or how return would be achieved.",
		rationaleHe:
			"מבטא תקווה משותפת לשיבה, בלי לפרט גבולות או דרך למימוש השיבה.",
	},
	"ortega (أورتيغا)::haweyte (هويتي / my identity)": {
		category: "no_clear_resolution",
		confidence: "high",
		basis: "full_lyrics",
		evidence: "مسلم مسيحي ايد وحدة فلسطين",
		rationaleEn:
			"Calls for solidarity among Palestinians of different faiths without setting out a settlement with Israel.",
		rationaleHe:
			"קורא לסולידריות בין פלסטינים בני דתות שונות, בלי לפרט הסדר עם ישראל.",
	},
	"eddy mack::the sound of war": {
		category: "exclusive_or_opposed",
		confidence: "high",
		basis: "full_lyrics",
		evidence: "I've got brothers at the checkpoint",
		rationaleEn:
			"The bid to take Palestine back is coupled with an explicit readiness for war rather than a negotiated outcome.",
		rationaleHe:
			"הקריאה להשיב את פלסטין מלווה בנכונות מפורשת למלחמה, ולא בהצעה להסדר במשא ומתן.",
	},
	"subliminal & the shadow::האור והצל (ha'or vehatzel / the light and the shadow)":
		{
			category: "no_clear_resolution",
			confidence: "high",
			basis: "full_lyrics",
			evidence: "אוהב ת'מדינה אבל זה לא אומר שיש בה צדק",
			rationaleEn:
				"The verse mentions attacks and questions justice at home without proposing a way to end the conflict.",
			rationaleHe:
				"הבית מזכיר פיגועים ומטיל ספק בצדק במדינה, בלי להציע דרך לסיים את הסכסוך.",
		},
	"tamir bar (תמיר בר)::קולג׳ (college)": {
		category: "no_clear_resolution",
		confidence: "high",
		basis: "full_lyrics",
		evidence: "כל המלחמות – אני אשם",
		rationaleEn:
			"The verse satirizes collective blame and does not propose an end to the war.",
		rationaleHe: "הבית לועג להאשמה קולקטיבית ואינו מציע דרך לסיים את המלחמה.",
	},
	"gido (גידו)::ההמרה (hahamara / the conversion)": {
		category: "no_clear_resolution",
		confidence: "high",
		basis: "full_lyrics",
		evidence: "אמצע הלילה בעזה קר",
		rationaleEn:
			"The Gaza–studio contrast and fence reference highlight unequal conditions; the song advocates no specific outcome.",
		rationaleHe:
			"הניגוד בין עזה לאולפן והאזכור של הגדר מדגישים פער בתנאים, בלי להציע פתרון.",
	},
	"bar alfandari (בר אלפנדרי)::בין הנהר לים (from the river to the sea) [2025 version]":
		{
			category: "peaceful_resolution",
			confidence: "high",
			basis: "full_lyrics",
			evidence: "And all we're asking is for a little peace",
			rationaleEn:
				"The rap verse explicitly asks for peace without proposing a border or a governing arrangement.",
			rationaleHe: "בית הראפ מבקש שלום במפורש, בלי להציע גבול או הסדר שלטוני.",
		},
	"netanel kahaniel (נתנאל קהניאל)::פרזות (parazot / unwalled)": {
		category: "no_clear_resolution",
		confidence: "high",
		basis: "full_lyrics",
		evidence: "ירושלים עיר הבירה",
		rationaleEn:
			"The lyric imagines Jerusalem without walls in a religious vision, not a specific settlement.",
		rationaleHe:
			"השיר מדמיין את ירושלים ללא חומות בחזון דתי, בלי להציע הסדר מסוים.",
	},
	"netanel kahaniel (נתנאל קהניאל)::ניגון מהלב (nigun mehalev / a melody from the heart)":
		{
			category: "no_clear_resolution",
			confidence: "high",
			basis: "full_lyrics",
			evidence: "עזבת תגיטרה והרמת את הנשק",
			rationaleEn:
				"The song mourns a friend killed on October 7 without proposing a way to end the war.",
			rationaleHe:
				"השיר מתאבל על חבר שנהרג ב־7 באוקטובר, בלי להציע דרך לסיום המלחמה.",
		},
	"netanel kahaniel (נתנאל קהניאל)::תבחרו משיח 2024 (vote moshiach 2024)": {
		category: "peaceful_resolution",
		confidence: "high",
		basis: "full_lyrics",
		evidence: "Why settle for a ceasefire we want peace",
		rationaleEn:
			"The verse explicitly calls for lasting peace and an end to the Gaza war without specifying a political arrangement.",
		rationaleHe:
			"הבית קורא מפורשות לשלום מתמשך ולסיום המלחמה בעזה, בלי להציע הסדר מדיני.",
	},
	"gido (גידו)::כולכם נאצ*ם (kulchem natzim / you’re all nazis)": {
		category: "no_clear_resolution",
		confidence: "high",
		basis: "full_lyrics",
		evidence: "מה אם אוריד לך את הבית בכח",
		rationaleEn:
			"The rhetorical question asks listeners to imagine coercion directed at themselves; it offers no proposal for ending the conflict.",
		rationaleHe:
			"השאלה הרטורית מבקשת מהמאזינים לדמיין שהכוח מופנה כלפיהם, בלי להציע דרך לסיום הסכסוך.",
	},
	"mp clan (מועצת הפועלים קלאן)::גליל מערבי (galil ma’aravi / western galilee)":
		{
			category: "peaceful_resolution",
			confidence: "high",
			basis: "full_lyrics",
			evidence: "מלחמת אחים או קיום משותף בין יהודים וערבים",
			rationaleEn:
				"The track calls for the communities of the Western Galilee to choose coexistence over civil strife, without naming a political arrangement.",
			rationaleHe:
				"השיר קורא לקהילות הגליל המערבי לבחור בקיום משותף במקום במלחמת אחים, בלי לנקוב בהסדר מדיני.",
		},
	"antithesis (אנטיתזה)::ima mechaka babayit": {
		category: "no_clear_resolution",
		confidence: "high",
		basis: "full_lyrics",
		evidence: "Of the plight of the Israeli M.I.A.s",
		rationaleEn:
			"The track campaigns for information and the return of missing soldiers or their remains, not for a particular settlement.",
		rationaleHe:
			"השיר קורא למסור מידע ולהשיב את החיילים הנעדרים או את גופותיהם, ולא מציע הסדר מדיני.",
	},
	"antithesis (אנטיתזה)::proud to be a zionist": {
		category: "peaceful_resolution",
		confidence: "high",
		basis: "full_lyrics",
		evidence: "People livin without fear, living in peace",
		rationaleEn:
			"The lyric imagines people living in safety and peace but does not name a political arrangement.",
		rationaleHe:
			"השיר מבקש שאנשים יחיו בביטחון ובשלום, אך אינו מציין הסדר מדיני.",
	},
	"shabak samech (שבק ס)::לעוף כמו ציפור (la’uf kmo tzipor / fly like a bird)":
		{
			category: "peaceful_resolution",
			confidence: "high",
			basis: "full_lyrics",
			evidence: "אדונים לעצמנו לא על אחינו, שכינינו",
			rationaleEn:
				"The song imagines an end to armed conflict and domination of neighbors without proposing a state arrangement.",
			rationaleHe:
				"השיר מדמיין סוף לעימות המזוין ולשליטה בשכנים, בלי להציע הסדר מדיני מסוים.",
		},
	"shabak samech (שבק ס)::מה שהיה היה (ma shehaya haya / what was is past)": {
		category: "no_clear_resolution",
		confidence: "high",
		basis: "full_lyrics",
		evidence: "מחלון המקלט עוד לא הפרחתי יונה",
		rationaleEn:
			"The shelter and dove reflect an unfulfilled longing for quiet; the track does not advocate an outcome for the conflict.",
		rationaleHe:
			"המקלט והיונה מבטאים געגוע לשקט שטרם הגיע, בלי לקדם פתרון לסכסוך.",
	},
	"blnky::מגדל שמירה (migdal shmira / guard tower)": {
		category: "no_clear_resolution",
		confidence: "high",
		basis: "full_lyrics",
		evidence: "אין אף פעם מנצח במלחמת אין ברירה",
		rationaleEn:
			"The artists recount military service and rocket alerts and question the cost of war without describing an alternative or settlement.",
		rationaleHe:
			"הראפרים מתארים שירות צבאי ואזעקות ומעלים שאלות על מחיר המלחמה בלי להציע חלופה או הסדר.",
	},
	"ari lesser::abraham": {
		category: "peaceful_resolution",
		confidence: "high",
		basis: "full_lyrics",
		evidence: "Share the land put down your gun",
		rationaleEn:
			"The verse explicitly calls for sharing the land and disarming, without specifying a political arrangement.",
		rationaleHe:
			"הבית קורא במפורש לחלוק את הארץ ולהניח את הנשק, בלי לפרט הסדר מדיני.",
	},
	"kosha dillz::dodging bullets": {
		category: "no_clear_resolution",
		confidence: "high",
		basis: "full_lyrics",
		evidence: "Defend my land from every coward",
		rationaleEn:
			"The verses defend identity and use a metaphor for hostility; they do not propose a resolution to the conflict.",
		rationaleHe:
			"הבתים מגינים על הזהות ומשתמשים בדימוי של עוינות, אך אינם מציעים דרך לפתור את הסכסוך.",
	},
	"kosha dillz::watermelon (avatiach / אבטיח)": {
		category: "no_clear_resolution",
		confidence: "medium",
		basis: "full_lyrics",
		evidence: "if you want the land give us our watermelon back",
		rationaleEn:
			"The chorus uses an emoji-for-land trade as satire rather than setting terms for a settlement.",
		rationaleHe:
			"הפזמון משתמש בעסקה של אימוג׳י תמורת שטח כסאטירה ולא מציע תנאים להסדר.",
	},
	"residente::bajo los escombros": {
		category: "no_clear_resolution",
		confidence: "high",
		basis: "full_lyrics",
		evidence: "كنت الدار وصرت حجار يا غزة",
		rationaleEn:
			"The verses and refrain depict destruction and endurance without offering a settlement.",
		rationaleHe: "הבתים והפזמון מתארים הרס והישרדות בלי להציע הסדר.",
	},
	"kosha dillz::with everything that's goin' on...what's goin' on?": {
		category: "peaceful_resolution",
		confidence: "medium",
		basis: "full_lyrics",
		evidence: "blood the same color all pools",
		rationaleEn:
			"The second verse calls for fewer casualties and recognizes a common search for peace without laying out terms.",
		rationaleHe:
			"הבית השני קורא לצמצום הנפגעים ומכיר בחיפוש משותף אחר שלום, בלי להציב תנאים להסדר.",
	},
	"kosha dillz::time for a conversation (macklemore response)": {
		category: "no_clear_resolution",
		confidence: "high",
		basis: "full_lyrics",
		evidence: "free palestine but you gon' free the hostages first",
		rationaleEn:
			"The closing line prioritizes release of the hostages, but the song does not set out terms for ending the conflict.",
		rationaleHe:
			"שורת הסיום נותנת קדימות לשחרור החטופים, אך השיר אינו מפרט תנאים לסיום הסכסוך.",
	},
	"halutzei hahalal (חלוצי החלל)::סתכל לתוך עיני (stakel letokh einai / look into my eyes)":
		{
			category: "peaceful_resolution",
			confidence: "high",
			basis: "full_lyrics",
			evidence: "בוא נשאר אחים ולא אויבים",
			rationaleEn:
				"The song asks listeners to remain brothers rather than enemies and rejects the logic of war without specifying a political arrangement.",
			rationaleHe:
				"השיר מבקש להישאר אחים ולא אויבים ודוחה את היגיון המלחמה, בלי להציע הסדר מדיני מסוים.",
		},
	"kla 6 (כלא 6)::ישראל (yisrael / israel)": {
		category: "no_clear_resolution",
		confidence: "high",
		basis: "full_lyrics",
		evidence: "פיגועים כאב ודרמה, אסור לאבד את הראש",
		rationaleEn:
			"The song describes attacks and mourning and asks how to live through them, without proposing an end to the conflict.",
		rationaleHe:
			"השיר מתאר פיגועים ואבל ושואל איך חיים לצידם, בלי להציע דרך לסיים את הסכסוך.",
	},
	"kla 6 (כלא 6)::זמנים (zmanim / times)": {
		category: "peaceful_resolution",
		confidence: "high",
		basis: "full_lyrics",
		evidence: "זה יום בו אין שום חומר נפץ ואין שום מלחמה",
		rationaleEn:
			"The verse imagines a future without explosives or war and does not specify a political arrangement.",
		rationaleHe:
			"הבית מתאר עתיד בלי חומר נפץ ובלי מלחמה, אך לא מפרט הסדר מדיני.",
	},
	"duda gang (דודא גאנג)::מי משוגע? (mi meshuga? / who’s crazy?)": {
		category: "exclusive_or_opposed",
		confidence: "medium",
		basis: "full_lyrics",
		evidence: "נכנסנו לעזה נצא רק שלא ישאר",
		rationaleEn:
			"The verses turn mourning after October 7 into calls for retaliation in Gaza, describing destruction there as the desired outcome.",
		rationaleHe:
			"הבתים עוברים מהאבל אחרי 7 באוקטובר לקריאות לנקמה בעזה, ומציגים הרס שם כתוצאה רצויה.",
	},
	"vadim mechona (ואדים מכונה)::לחיות בסרט (כמה טוב היה) (lichyot baseret / living in a movie)":
		{
			category: "no_clear_resolution",
			confidence: "high",
			basis: "full_lyrics",
			evidence: "שלא הכרנו מגפות וחטופים",
			rationaleEn:
				"The lyric contrasts earlier daily life with the shock of the hostage crisis and offers no political prescription.",
			rationaleHe:
				"המילים מעמידות את שגרת החיים הקודמת מול הטלטלה של משבר החטופים, בלי להציע פתרון מדיני.",
		},
	"ryskinder (רייסקינדר)::גולשים בפלסטין (golshim bepalestine / surfing palastine)":
		{
			category: "no_clear_resolution",
			confidence: "high",
			basis: "full_lyrics",
			evidence: "מלחמות זה די חרא עדיף לתפוס גלים",
			rationaleEn:
				"The satire rejects war and reserve duty but does not call for a specific way to end the conflict.",
			rationaleHe:
				"הסאטירה דוחה מלחמה ושירות מילואים, אך אינה קוראת לדרך מסוימת לסיום הסכסוך.",
		},
	"tau tau (טאו טאו)::שבע עשר שש שלושים (seven ten six thirty)": {
		category: "no_clear_resolution",
		confidence: "high",
		basis: "full_lyrics",
		evidence: "ומסיבת הטבע הפכה למסיבת הטבח",
		rationaleEn:
			"The recording mourns victims of the October 7 attacks without proposing a resolution.",
		rationaleHe:
			"השיר מבטא אבל על קורבנות מתקפות 7 באוקטובר בלי להציע דרך לסיום הסכסוך.",
	},
	"talisman (טליסמאן)::מעזה ועד לבנון (me’aza ve’ad levanon / from gaza to lebanon)":
		{
			category: "no_clear_resolution",
			confidence: "high",
			basis: "full_lyrics",
			evidence: "וכמה דמעות יש מעזה ועד לבנון",
			rationaleEn:
				"The song puts personal distress alongside wartime grief but does not suggest an outcome for the conflict.",
			rationaleHe:
				"השיר מציב מצוקה אישית לצד אבל בזמן מלחמה, בלי להציע פתרון לסכסוך.",
		},
	"social waste::αίμα (aima / blood)": {
		category: "no_clear_resolution",
		confidence: "high",
		basis: "full_lyrics",
		evidence: "انا خوفك ورعبك تحت القصف",
		rationaleEn:
			"The verses call for exiles to return but do not specify a political settlement or say how the conflict should end.",
		rationaleHe:
			"הבתים קוראים לשיבת הגולים, אך אינם מפרטים הסדר מדיני או דרך לסיים את הסכסוך.",
	},
	"avi mesika (אבי מסיקה)::יד ביד (yad beyad / hand in hand)": {
		category: "no_clear_resolution",
		confidence: "high",
		basis: "full_lyrics",
		evidence: "אז למה אנשים פוחדים ונשארים בבית",
		rationaleEn:
			"The song calls for solidarity and relief from fear but does not say how to resolve the conflict.",
		rationaleHe:
			"השיר קורא ללכידות ולחיים ללא פחד, אך אינו מציע דרך ליישוב הסכסוך.",
	},
	"diwon & kosha dillz::no more war (drums of peace)": {
		category: "peaceful_resolution",
		confidence: "high",
		basis: "full_lyrics",
		evidence: "we both want peace and it’s still getting sorted",
		rationaleEn:
			"The song imagines a mutual desire for peace and explicitly calls for an end to war without proposing terms.",
		rationaleHe:
			"השיר מציג רצון הדדי בשלום וקורא במפורש לסיום המלחמה בלי להציע תנאים להסדר.",
	},
	"nemesh (נמש)::עבדים (avadim / slaves)": {
		category: "no_clear_resolution",
		confidence: "high",
		basis: "full_lyrics",
		evidence: "הסכסוך עם השכנים שלי כבר ייפתר",
		rationaleEn:
			"The verse mourns the prospect of another generation fighting, without calling for particular terms or proposing a way to end the conflict.",
		rationaleHe:
			"הבית מביע צער על האפשרות שדור נוסף יילחם, בלי לקרוא לתנאים מסוימים או להציע דרך לסיום הסכסוך.",
	},
	"nemesh (נמש)::רוחות של חיילים (ruchot shel hayalim / ghosts of soldiers)": {
		category: "no_clear_resolution",
		confidence: "high",
		basis: "full_lyrics",
		evidence: "ראש הממשלה אנ'לא נלחם ת'מלחמה שלך",
		rationaleEn:
			"The verse questions whose war the soldier is fighting and the chorus calls for change, but neither proposes a resolution to the conflict.",
		rationaleHe:
			"הבית שואל במלחמתו של מי החייל נלחם והפזמון קורא לשינוי, אך אינם מציעים פתרון לסכסוך.",
	},
	"nemesh (נמש)::שומר ישראלי (shomer yisraeli / israeli guard)": {
		category: "no_clear_resolution",
		confidence: "high",
		basis: "full_lyrics",
		evidence: "שחמט גנרלים, משחקים פה בגופנו",
		rationaleEn:
			"The song questions how leaders use soldiers and recalls previous withdrawals without proposing how the conflict should end.",
		rationaleHe:
			"השיר מבקר את האופן שבו מנהיגים משתמשים בחיילים ומזכיר נסיגות קודמות, בלי להציע כיצד לסיים את הסכסוך.",
	},
	"nemesh & shuliyat hakosem (נמש ושוליית הקוסם)::ישראל (yisrael / israel)": {
		category: "no_clear_resolution",
		confidence: "high",
		basis: "full_lyrics",
		evidence: "לא רוצה למות מרקטה, בסדר?",
		rationaleEn:
			"The dialogue weighs life in Israel against fears of rocket fire and military loss. Neither speaker proposes a resolution to the conflict.",
		rationaleHe:
			"הדיאלוג מציב את החיים בישראל מול החשש מירי רקטות ומשכול צבאי. אף אחת מהדמויות אינה מציעה פתרון לסכסוך.",
	},
	"tamer nafar (תאמר נפאר)::rock it like a palestinian": {
		category: "insufficient_evidence",
		confidence: "low",
		basis: "unavailable",
		evidence: "",
		rationaleEn:
			"The linked release confirms the recording, but its lyrics have not been verified for classification.",
		rationaleHe:
			"המקור המקושר מאמת את ההקלטה, אך מילותיה לא אומתו לצורך הסיווג.",
	},
	"subliminal (סאבלימינל)::חומות (homot / walls)": {
		category: "no_clear_resolution",
		confidence: "high",
		basis: "full_lyrics",
		evidence: "כל אדם עם דיעה קדומה - לבנה / כל פחד שמונע הצלחה - לבנה",
		rationaleEn:
			"The lyric joins security imagery and a City of David refrain to walls as prejudice and barriers to local hip-hop. It proposes no specific Israeli–Palestinian political resolution; the call to bring down walls does not establish a stance on a particular border or separation barrier.",
		rationaleHe:
			"המילים מחברות דימויי ביטחון ופזמון על עיר דוד לחומות כדעות קדומות וחסמים בפני ההיפ־הופ המקומי. אין בהן הצעה לפתרון מדיני ישראלי־פלסטיני מסוים; הקריאה להפלת חומות אינה מעידה על עמדה כלפי גבול או מכשול הפרדה מסוים.",
	},
	"hillel gutman & young buta (הילל גוטמן ויאנג בוטה)::איזה יום (eize yom / what a day)":
		{
			category: "no_clear_resolution",
			confidence: "high",
			basis: "full_lyrics",
			evidence: "עכשיו הם יראו אותנו נכנסים / עם טנקים ועם מטוסים",
			rationaleEn:
				"The lyrics support military action and national solidarity after October 7, but do not propose a political settlement or an end-state for the conflict.",
			rationaleHe:
				"המילים תומכות בפעולה צבאית ובלכידות לאומית לאחר 7 באוקטובר, אך אינן מציעות הסדר מדיני או מצב סיום לסכסוך.",
		},
	"the shadow (הצל)::צל המוות (tzel hamavet / shadow of death)": {
		category: "no_clear_resolution",
		confidence: "high",
		basis: "full_lyrics",
		evidence: "החיים הם חור שחור כשמביטים בתוך קנה",
		rationaleEn:
			"The song reflects on combat deaths and grief without proposing how the conflict should end.",
		rationaleHe: "השיר עוסק במוות בקרב ובשכול בלי להציע דרך לסיים את הסכסוך.",
	},
	"subliminal (סאבלימינל)::peace in the middle east": {
		category: "peaceful_resolution",
		confidence: "high",
		basis: "full_lyrics",
		evidence: "We need peace in the Middle East",
		rationaleEn:
			"The chorus explicitly calls for peace and an end to religious violence without naming a political arrangement.",
		rationaleHe:
			"הפזמון קורא במפורש לשלום ולהפסקת האלימות בשם הדת בלי להציע הסדר מדיני.",
	},
	"shai 360 (שי 360)::forgive & forget": {
		category: "peaceful_resolution",
		confidence: "high",
		basis: "full_lyrics",
		evidence: "Extend our hands out and put our arms down.",
		rationaleEn:
			"The outro urges reconciliation and laying down arms without naming a political arrangement.",
		rationaleHe: "בסיום השיר יש קריאה לפיוס ולהנחת הנשק בלי להציע הסדר מדיני.",
	},
	"shai 360 (שי 360)::חיילים אלמונים (unknown soldiers)": {
		category: "no_clear_resolution",
		confidence: "high",
		basis: "full_lyrics",
		evidence: "חיילים אלמונים הננו, בלי מדים",
		rationaleEn:
			"The adaptation reprises a pre-state underground anthem without setting out a present-day political settlement.",
		rationaleHe:
			"העיבוד חוזר להמנון מחתרתי מתקופת המנדט בלי להציע הסדר מדיני בהווה.",
	},
	"haykal (هيكل)::vespa": {
		category: "no_clear_resolution",
		confidence: "high",
		basis: "full_lyrics",
		evidence: "هذا بعْد ما انتهى الاجتياح",
		rationaleEn:
			"The song recalls a military incursion without proposing an outcome for the conflict.",
		rationaleHe: "השיר נזכר בפלישה צבאית בלי להציע פתרון לסכסוך.",
	},
	"haykal (هيكل)::tatreez (تطريز)": {
		category: "no_clear_resolution",
		confidence: "high",
		basis: "full_lyrics",
		evidence: "عمو جندي قنبلتك ريحتها بتقتل",
		rationaleEn:
			"The verse confronts a soldier without proposing how the conflict should end.",
		rationaleHe: "הבית פונה לחייל בלי להציע כיצד לסיים את הסכסוך.",
	},
	"haykal (هيكل)::sot ramallah (صوت رام الله)": {
		category: "no_clear_resolution",
		confidence: "high",
		basis: "full_lyrics",
		evidence: "أوسلو ، انتفاضة ، اجتياح ، فلتان",
		rationaleEn:
			"The verse invokes Oslo among earlier upheavals, without endorsing an agreement or proposing a solution.",
		rationaleHe:
			"הבית מזכיר את אוסלו בין טלטלות העבר, בלי לתמוך בהסכם או להציע פתרון.",
	},
	"haykal (هيكل)::belef bedoor (بلف بدور)": {
		category: "no_clear_resolution",
		confidence: "high",
		basis: "full_lyrics",
		evidence: "السفر صعب في هيك جواز",
		rationaleEn:
			"The narrator describes travel difficulties but proposes no solution to the conflict.",
		rationaleHe: "הדובר מתאר קשיי נסיעה אבל אינו מציע פתרון לסכסוך.",
	},
	"fawzi & smokaholic::fish majal (فش مجال)": {
		category: "no_clear_resolution",
		confidence: "high",
		basis: "full_lyrics",
		evidence: "ليش نازلين تهريب عبلادي",
		rationaleEn:
			"The song questions having to sneak into one’s homeland without naming a desired settlement.",
		rationaleHe: "השיר תוהה על הצורך להתגנב אל המולדת בלי לתאר הסדר רצוי.",
	},
	"kallemi::one day": {
		category: "no_clear_resolution",
		confidence: "high",
		basis: "full_lyrics",
		evidence: "اننا للأرض وإليها راجعون",
		rationaleEn:
			"The verse imagines a return home but does not propose how it would happen or what political arrangement would follow.",
		rationaleHe:
			"הבית מדמיין שיבה הביתה אך אינו מציע כיצד תתרחש או איזה הסדר מדיני יבוא בעקבותיה.",
	},
	"doc jazz::intifada": {
		category: "peaceful_resolution",
		confidence: "medium",
		basis: "full_lyrics",
		evidence: "Just to live their life in peace",
		rationaleEn:
			"The chorus explicitly aspires to life in peace under no occupation, without proposing a governing arrangement.",
		rationaleHe:
			"הפזמון מבקש במפורש חיים בשלום ללא כיבוש, בלי להציע הסדר שלטוני.",
	},
	"doc jazz::wake up!": {
		category: "no_clear_resolution",
		confidence: "high",
		basis: "full_lyrics",
		evidence: "That sometimes silence is complicity",
		rationaleEn:
			"The song calls on listeners to speak out against wartime harm, without proposing a resolution to the conflict.",
		rationaleHe:
			"השיר קורא למאזינים להשמיע קול נגד פגיעה בזמן לחימה, בלי להציע פתרון לסכסוך.",
	},
	"doc jazz::hungry": {
		category: "no_clear_resolution",
		confidence: "high",
		basis: "full_lyrics",
		evidence: "Freedom and human rights are on my list",
		rationaleEn:
			"The narrator demands freedom and human rights as a hunger striker, without proposing a political settlement.",
		rationaleHe:
			"הדובר דורש חירות וזכויות אדם כשובת רעב, בלי להציע הסדר מדיני.",
	},
	"doc jazz::stare it in the face": {
		category: "no_clear_resolution",
		confidence: "high",
		basis: "full_lyrics",
		evidence: "And that’s my insubordination and my dignity",
		rationaleEn:
			"The song calls for defiance and dignity without specifying a political end state.",
		rationaleHe:
			"השיר קורא לעמידה על הכבוד ולסירוב להיכנע, בלי להגדיר יעד מדיני.",
	},
	"doc jazz::closure (war crimes)": {
		category: "peaceful_resolution",
		confidence: "medium",
		basis: "full_lyrics",
		evidence: "Closing all the doors to peace / Also hurts yourself",
		sourceUrl: "https://www.antiwarsongs.org/canzone.php?id=8544&lang=en",
		rationaleEn:
			"The chorus treats closed doors to peace as self-harming and points toward peace, without specifying a political settlement.",
		rationaleHe:
			"הפזמון מתאר את סגירת הדלתות בפני השלום כפגיעה עצמית ומכוון לשלום, בלי לפרט הסדר מדיני.",
	},
	"doc jazz::break the silence": {
		category: "no_clear_resolution",
		confidence: "high",
		basis: "full_lyrics",
		evidence: "Break the silence / Stop the violence",
		sourceUrl: "https://www.antiwarsongs.org/canzone.php?id=8559&lang=en",
		rationaleEn:
			"The song demands an end to silence and violence but does not propose a political resolution.",
		rationaleHe:
			"השיר דורש לשבור את השתיקה ולעצור את האלימות אך אינו מציע פתרון מדיני.",
	},
	"doc jazz::run for your life": {
		category: "exclusive_or_opposed",
		confidence: "medium",
		basis: "full_lyrics",
		evidence: "You better run for your life / If you want to destroy Palestine",
		sourceUrl: "https://www.antiwarsongs.org/canzone.php?id=33920&lang=en",
		rationaleEn:
			"The song warns adversaries to run for their lives and invokes return and resistance rather than a shared or negotiated outcome.",
		rationaleHe:
			"השיר מזהיר את יריביו לברוח לחייהם ומזכיר שיבה והתנגדות, ולא תוצאה משותפת או מדוברת.",
	},
	"saint levant (سانت ليفانت)::nasser": {
		category: "no_clear_resolution",
		confidence: "medium",
		basis: "full_lyrics",
		evidence: "2048 we going home",
		rationaleEn:
			"The refrain imagines return but does not say how it would be achieved or governed.",
		rationaleHe: "הפזמון מדמיין שיבה, אך אינו מציע כיצד לממש או להסדיר אותה.",
	},
	"47soul (٤٧ سول)::sghar el balad (صغار البلد)": {
		category: "no_clear_resolution",
		confidence: "medium",
		basis: "full_lyrics",
		evidence: "Everything that I left behind I know is mine",
		rationaleEn:
			"The refrain affirms continued belonging after departure but does not propose a settlement.",
		rationaleHe:
			"הפזמון עומד על שייכות שנמשכת אחרי העזיבה, בלי להציע הסדר מדיני.",
	},
	"47soul (٤٧ سول)::ya kho (يخو / my brother)": {
		category: "no_clear_resolution",
		confidence: "high",
		basis: "full_lyrics",
		evidence: "ما عرفنا نغنيلك كلمة تواسيكي",
		rationaleEn:
			"The song mourns loss and questions who gets heard without proposing a political settlement.",
		rationaleHe: "השיר מבטא אבל ושואל למי מקשיבים, בלי להציע הסדר מדיני.",
	},
	"47soul (٤٧ سول)::ghost town (جوست تاون)": {
		category: "no_clear_resolution",
		confidence: "high",
		basis: "full_lyrics",
		evidence: "I’ve been streaming it live to give you some context",
		rationaleEn:
			"The lyrics document destruction and protest occupation but give no terms for a settlement.",
		rationaleHe:
			"המילים מתעדות הרס ומוחות נגד הכיבוש בלי לפרט תנאים להסדר מדיני.",
	},
	"47soul (٤٧ سول)::the signal (ذا سيجنال)": {
		category: "no_clear_resolution",
		confidence: "high",
		basis: "full_lyrics",
		evidence: "can you see us after the protest",
		rationaleEn:
			"The song calls for sustained visibility for Palestinian protest without proposing a political settlement.",
		rationaleHe:
			"השיר מבקש להמשיך לראות את המחאה הפלסטינית ואינו מציע הסדר מדיני.",
	},
	"dam (דאם)::milliardat (ملياردات / billions)": {
		category: "no_clear_resolution",
		confidence: "high",
		basis: "full_lyrics",
		evidence: "وملياردات الدولارات عشان نعيش في شتات",
		rationaleEn:
			"The lyrics link money and diaspora without proposing terms for a settlement.",
		rationaleHe: "המילים קושרות בין כסף לחיים בפזורה בלי להציע תנאים להסדר.",
	},
	"dam (דאם)::dathiruni (دثروني / cover me)": {
		category: "no_clear_resolution",
		confidence: "high",
		basis: "full_lyrics",
		evidence: "الأمس شهيد اليوم رهينة",
		rationaleEn:
			"The lyric uses images of loss and captivity but names no settlement.",
		rationaleHe: "השיר משתמש בדימויים של אובדן ושבי בלי להציע הסדר.",
	},
	"bshndy::msafer (prod. nabsboi)": {
		category: "no_clear_resolution",
		confidence: "high",
		basis: "full_lyrics",
		evidence: "خبرة حرب بس مفش انتصار",
		rationaleEn:
			"The song reflects on living through war rather than proposing its resolution.",
		rationaleHe: "השיר מתאר חיים בזמן מלחמה ואינו מציע כיצד לסיים אותה.",
	},
	"bshndy::fesh wagt (prod. nabsboi)": {
		category: "no_clear_resolution",
		confidence: "high",
		basis: "full_lyrics",
		evidence: "مات بغارة",
		rationaleEn:
			"The lyrics depict loss under bombardment and do not lay out a settlement.",
		rationaleHe: "המילים מתארות אובדן תחת הפצצות ואינן מציעות הסדר.",
	},
	"ohav givati (אוהב גבעתי)::הגיבורים של יולי (hagiborim shel yuli / july’s heroes)":
		{
			category: "peaceful_resolution",
			confidence: "medium",
			basis: "full_lyrics",
			evidence: "שאולי לא יגדלו למלחמות, בצל הזכרונות",
			rationaleEn:
				"The song hopes children will not grow up with war but does not set out a political settlement.",
			rationaleHe:
				"השיר מביע תקווה שילדים לא יגדלו למלחמות, אך אינו מציע הסדר מדיני.",
		},
	"ohav givati (אוהב גבעתי)::שתי טיפות (shtei tipot / two drops)": {
		category: "no_clear_resolution",
		confidence: "high",
		basis: "full_lyrics",
		evidence: "כל לילה אני קם שוב מאותו חלום",
		rationaleEn:
			"The track recounts combat, loss and recurring nightmares rather than proposing a resolution.",
		rationaleHe:
			"השיר מתאר לחימה, אובדן וסיוטים חוזרים ואינו מציע פתרון מדיני.",
	},
	"ohav givati (אוהב גבעתי)::שיר על שיר (shir al shir / a song for shir)": {
		category: "no_clear_resolution",
		confidence: "high",
		basis: "full_lyrics",
		evidence: "נלחמת לי על הבית",
		rationaleEn:
			"The lyric commemorates a person killed in the attack; it does not advocate a political outcome.",
		rationaleHe: "השיר מנציח את אילת שנהרגה במתקפה ואינו מקדם תוצאה מדינית.",
	},
	"shabjdeed (شبجديد)::tab hal (طب هل / so, is it?)": {
		category: "no_clear_resolution",
		confidence: "high",
		basis: "full_lyrics",
		evidence: "في طوابير على الدور نتصفّت",
		rationaleEn:
			"The song questions Oslo's promises and depicts checkpoint queues without offering an alternative settlement.",
		rationaleHe:
			"השיר מפקפק בהבטחות של אוסלו ומתאר תורים במחסום, בלי להציע הסדר חלופי.",
	},
	"shiroto (שירוטו)::נמוך (namuch / low)": {
		category: "no_clear_resolution",
		confidence: "high",
		basis: "full_lyrics",
		evidence: "ודייגים בעזה, עם סירות קשורות למזח",
		rationaleEn:
			"Criticism of occupation and restricted fishing does not specify a political settlement.",
		rationaleHe: "הביקורת על הכיבוש והגבלות הדיג אינה כוללת הצעה להסדר מדיני.",
	},
	"shabjdeed (شبجديد)::jaw ard (جو أرض)": {
		category: "no_clear_resolution",
		confidence: "high",
		basis: "full_lyrics",
		evidence: "في القيود والأغلال ومتاريس الجبال",
		rationaleEn:
			"The song expresses defiance against military forces without endorsing or ruling out a political settlement.",
		rationaleHe:
			"השיר מבטא התרסה כלפי כוחות צבאיים בלי לתמוך בהסדר מדיני או לשלול אותו.",
	},
	"shabjdeed (شبجديد)::slv (سلڤ)": {
		category: "no_clear_resolution",
		confidence: "high",
		basis: "full_lyrics",
		evidence: "عشان تعرف بس قديش بحب بلادي",
		rationaleEn:
			"The song disputes cultural representation, not the terms of a political settlement.",
		rationaleHe: "השיר עוסק במחלוקת על ייצוג תרבותי ולא בתנאי הסדר מדיני.",
	},
	"daboor (دابور)::daboor (ضبور)": {
		category: "no_clear_resolution",
		confidence: "high",
		basis: "full_lyrics",
		evidence: "كسخت تطبيع الإمارات كتير مرات",
		rationaleEn:
			"The track rejects UAE–Israel normalization without endorsing or ruling out an Israeli–Palestinian settlement.",
		rationaleHe:
			"השיר מתנגד לנורמליזציה בין האמירויות לישראל בלי לתמוך בהסדר ישראלי־פלסטיני או לשלול אותו.",
	},
	"daboor (دابور)::wadda3 (ودّع / farewell)": {
		category: "no_clear_resolution",
		confidence: "high",
		basis: "full_lyrics",
		evidence: "شو دسد ديون ولا سد جروح",
		rationaleEn:
			"The song describes the toll of life in Jerusalem rather than advocating a political settlement.",
		rationaleHe:
			"השיר מתאר את המחיר האישי של החיים בירושלים ולא קורא להסדר מדיני.",
	},
	"fawzi & shabjdeed (فوزي وشبجديد)::youmi (يومي / my day)": {
		category: "no_clear_resolution",
		confidence: "high",
		basis: "full_lyrics",
		evidence: "بوابة الفحص مُغلقة، بوابة الفوار مُغلقة",
		rationaleEn:
			"The repeated gate closures document restricted mobility, without advocating a particular political settlement.",
		rationaleHe:
			"החזרה על סגירת השערים מתארת הגבלת תנועה, בלי לקרוא להסדר מדיני מסוים.",
	},
	"r3d::bi balash (ببلاش / for free)": {
		category: "no_clear_resolution",
		confidence: "high",
		basis: "full_lyrics",
		evidence: "هان فش امان هان فش امان",
		rationaleEn:
			"The lyrics describe checkpoints, military searches and fear of bombardment without setting out a political settlement.",
		rationaleHe:
			"המילים מתארות מחסומים, חיפושים צבאיים ופחד מהפצצות, בלי לנסח הסדר מדיני.",
	},
	"shabjdeed (شبجديد)::fein el dawa (فين الدوا / where’s the remedy?)": {
		category: "no_clear_resolution",
		confidence: "high",
		basis: "full_lyrics",
		evidence: "قصفوا أشكلون وين كنت",
		rationaleEn:
			"The verse moves between bombardment, militant rhetoric, and imagined flight rather than articulating a political settlement.",
		rationaleHe:
			"הבית נע בין הפגזה, רטוריקה לוחמנית ודמיון של בריחה, בלי לנסח הסדר מדיני.",
	},
	"tamer nafar (תאמר נפאר)::change the world for me": {
		category: "no_clear_resolution",
		confidence: "high",
		basis: "full_lyrics",
		evidence: "They confiscate water excuse my flows if they got dry",
		rationaleEn:
			"The lyrics describe dispossession and the limits of activism without endorsing a political settlement.",
		rationaleHe:
			"המילים מתארות נישול ואת מגבלות הפעילות הציבורית, בלי לתמוך בהסדר מדיני.",
	},
	"tamer nafar (תאמר נפאר)::bab al shams (باب الشمس / gate of the sun)": {
		category: "no_clear_resolution",
		confidence: "high",
		basis: "full_lyrics",
		evidence: "طلعنا في باصات تنحضر زفافهم",
		rationaleEn:
			"The fictional wedding dramatizes a protest against settlement expansion, without proposing a political settlement.",
		rationaleHe:
			"החתונה הבדיונית ממחישה מחאה נגד הרחבת התנחלויות, בלי להציע הסדר מדיני.",
	},
	"tamer nafar (תאמר נפאר)::korsi (كرسي / chair)": {
		category: "no_clear_resolution",
		confidence: "high",
		basis: "full_lyrics",
		evidence: "ممنوع يسوقو بلا بالغ بس مسموح يطخو ولادنا",
		rationaleEn:
			"The call to break cycles of revenge does not propose a political settlement.",
		rationaleHe: "הקריאה לשבירת מעגל הנקמה אינה הצעה להסדר מדיני.",
	},
	"dam (דאם)::jasadik-hom (جسدكهم)": {
		category: "no_clear_resolution",
		confidence: "high",
		basis: "full_lyrics",
		evidence:
			"اذا انت بتقاوم بتمس في صهيونيتهم اذا انا بقاوم بمس كمان بذكوريتهم",
		rationaleEn:
			"The verse links national and gendered resistance without proposing a political settlement.",
		rationaleHe: "הבית קושר בין מאבק לאומי ומגדרי בלי להציע הסדר מדיני.",
	},
	"bashar murad (بشار مراد)::antenne (انتين)": {
		category: "no_clear_resolution",
		confidence: "high",
		basis: "full_lyrics",
		evidence: "بحاول افلت من واقع عندو عضة روتفايلر",
		rationaleEn:
			"The lyrics depict pressure and a desire to tune out, without proposing a political settlement.",
		rationaleHe: "השיר מתאר לחץ ורצון להתנתק, ללא חזון להסדר מדיני.",
	},
	"lowkey::palestine will never die": {
		category: "no_clear_resolution",
		confidence: "medium",
		basis: "full_lyrics",
		evidence: "Do C-sections, no anaesthetics",
		rationaleEn:
			"The lyrics call for Palestinian freedom but do not specify a framework for a political agreement.",
		rationaleHe:
			"המילים קוראות לחירות פלסטינית, אך אינן מציעות מסגרת להסדר מדיני.",
	},
	"naïssam jalal, osloob & al akhareen::fight back": {
		category: "no_clear_resolution",
		confidence: "high",
		basis: "catalog_excerpt",
		evidence: "والاحتلال شغال بشفط الاراضي",
		rationaleEn:
			"The song condemns occupation and land loss and raises refugee return without spelling out a political settlement.",
		rationaleHe:
			"השיר מגנה את הכיבוש ואת אובדן הקרקע ומעלה את שאלת שיבת הפליטים, בלי לפרט הסדר מדיני.",
	},
	"naïssam jalal, osloob & al akhareen::al akhareen (الآخرين / the others)": {
		category: "no_clear_resolution",
		confidence: "high",
		basis: "catalog_excerpt",
		evidence: "احنا موجودين هون",
		rationaleEn:
			"The song affirms the presence of displaced and marginalized people; it offers no political settlement.",
		rationaleHe:
			"השיר עומד על נוכחותם של עקורים ואנשים שנדחקו לשוליים, בלי להציע הסדר מדיני.",
	},
	"naïssam jalal, osloob & al akhareen::qalou (قالوا / they said)": {
		category: "no_clear_resolution",
		confidence: "high",
		basis: "catalog_excerpt",
		evidence: "وجدار يقطع الطريق يقطع الاحلام",
		rationaleEn:
			"The track depicts fragmented land and restricted movement without proposing a political settlement.",
		rationaleHe: "השיר מתאר חלוקת שטח והגבלת תנועה בלי להציע הסדר מדיני.",
	},
	"naïssam jalal, osloob & al akhareen::mafraq tareeq (مفرق طريق / crossroads)":
		{
			category: "no_clear_resolution",
			confidence: "high",
			basis: "catalog_excerpt",
			evidence: "ببلد معرفتش اكون منها",
			rationaleEn:
				"The narrative is about statelessness and insecure legal status, not a proposed resolution to the conflict.",
			rationaleHe:
				"השיר עוסק בחוסר אזרחות ובמעמד משפטי לא יציב, ולא מציע פתרון לסכסוך.",
		},
	"shabak samech (שבק ס)::מפילים את הפצצה (mepilim et haptzatza / dropping the bomb)":
		{
			category: "no_clear_resolution",
			confidence: "high",
			basis: "full_lyrics",
			evidence: "שום שמחה שום אסון שירות בלבנון",
			rationaleEn:
				"The verse refers to military service in Lebanon but makes no proposal for ending the conflict.",
			rationaleHe:
				"הבית מזכיר שירות צבאי בלבנון אך אינו מציע דרך לסיים את הסכסוך.",
		},
	"hadag nahash (הדג נחש)::להתחלק בעיר (lehitchalek ba'ir / share the city)": {
		category: "peaceful_resolution",
		confidence: "high",
		basis: "full_lyrics",
		evidence: "נתחלק בעיר לא נפרק את העיר",
		rationaleEn:
			"The repeated appeal for Jews and Arabs to share Jerusalem advocates peaceful coexistence without setting out a two-state plan.",
		rationaleHe:
			"הקריאה החוזרת ליהודים ולערבים לחלוק את ירושלים מצדדת בחיים משותפים בלי להציע תוכנית לשתי מדינות.",
	},
	"subliminal (סאבלימינל)::עיניים להם (eynaim lahem / their eyes)": {
		category: "no_clear_resolution",
		confidence: "high",
		basis: "full_lyrics",
		evidence: "לא אניות סיוע! זה אניות טרור!",
		rationaleEn:
			"The verse takes a hawkish position on the flotilla but does not propose a political resolution.",
		rationaleHe: "הבית נוקט עמדה נצית כלפי המשט, אך אינו מציע הסדר מדיני.",
	},
	"hezi lahav (חזי להב)::מי שיורה עלינו בן זונה (mi sheyore aleinu ben zona)": {
		category: "no_clear_resolution",
		confidence: "medium",
		basis: "full_lyrics",
		evidence: "אך יש לי בית אחד אמא אחת וקשה לה לישון בלילות",
		rationaleEn:
			"The chorus threatens retaliation against attackers but gives no proposal for resolving the conflict.",
		rationaleHe:
			"הפזמון מאיים בתגובה אלימה נגד התוקפים, אך אינו מציע הסדר לסכסוך.",
	},
	"hadag nahash (הדג נחש)::קוסאמאמק (kusamak)": {
		category: "no_clear_resolution",
		confidence: "high",
		basis: "full_lyrics",
		evidence: "סעו כבר ליריחו ותקנו שמה ז'יטונים",
		rationaleEn:
			"The Jericho casino reference is a jab in a song about surveillance, not a proposal to resolve the conflict.",
		rationaleHe:
			"האזכור של הקזינו ביריחו הוא עקיצה בשיר על מעקב, ולא הצעה ליישוב הסכסוך.",
	},
	"quami (קוואמי)::מכשפות (machshefot / witches)": {
		category: "no_clear_resolution",
		confidence: "high",
		basis: "full_lyrics",
		evidence: "להיכנס בעם שלם - לא דרך לשרוד",
		rationaleEn:
			"The song rejects collective blame and ethnic or religious hatred without proposing a political settlement.",
		rationaleHe:
			"השיר דוחה האשמה קולקטיבית ושנאה על רקע לאומי או דתי, בלי להציע הסדר מדיני.",
	},
	"hanouneh (hanna cinthio)::gaza/nye (oh gaza / أوه غزّة)": {
		category: "no_clear_resolution",
		confidence: "medium",
		basis: "partial_lyrics",
		evidence: "سنة جديدة حرب قدميه, بقصّة جديده",
		rationaleEn:
			"The verse describes repeated war and danger for civilians without setting out a resolution.",
		rationaleHe: "הבית מתאר מלחמה חוזרת וסכנה לאזרחים בלי להציע פתרון.",
	},
	"ari lesser::boycott israel": {
		category: "no_clear_resolution",
		confidence: "high",
		basis: "full_lyrics",
		evidence: "Boycott Israel, if you think that’s just",
		rationaleEn:
			"The song criticizes a boycott tactic without proposing terms for resolving the conflict.",
		rationaleHe: "השיר מבקר את השימוש בחרם בלי להציע תנאים ליישוב הסכסוך.",
	},
	"ari lesser::indigenous": {
		category: "peaceful_resolution",
		confidence: "high",
		basis: "full_lyrics",
		evidence: "And all we’re asking is for little peace",
		rationaleEn:
			"The chorus explicitly asks for peace while affirming Jewish historical ties, without proposing borders or a governing arrangement.",
		rationaleHe:
			"הפזמון מבקש במפורש שלום ומדגיש את הזיקה היהודית ההיסטורית, בלי להציע גבולות או הסדר שלטוני.",
	},
	"emsallam (مسلّم)::إدوارد سعيد (edward sa’ed)": {
		category: "no_clear_resolution",
		confidence: "high",
		basis: "full_lyrics",
		evidence: "و اظل عمّاني من أصول فلسطينية",
		rationaleEn:
			"The verse describes inherited displacement and belonging without setting out terms for a settlement.",
		rationaleHe:
			"הבית מתאר עקירה שעוברת מדור לדור ותחושת שייכות, בלי להציע תנאים להסדר.",
	},
};

const MANUAL_REVIEW_OVERRIDES: Record<
	string,
	{
		category: ClassificationCategory;
		confidence: Confidence;
		rationaleEn: string;
		rationaleHe: string;
		evidence?: string;
		basis?: EvidenceBasis;
	}
> = {
	"51% (51 אחוז)::למה ת'סתם (lama ta stam)": {
		category: "no_clear_resolution",
		confidence: "high",
		basis: "full_lyrics",
		evidence: 'נוסעים לצפון הופעות בממ"ד',
		rationaleEn:
			"It recalls performing near rocket fire without suggesting a way to end the conflict.",
		rationaleHe:
			"השיר מתאר הופעות בצל ירי רקטות, בלי להציע דרך לסיים את הסכסוך.",
	},
	"pele ozen (פלא אוזן)::כאוס (chaos)": {
		category: "peaceful_resolution",
		confidence: "high",
		basis: "full_lyrics",
		evidence: "כולנו מאותו מקום אז די להילחם",
		rationaleEn:
			"The verse explicitly calls for an end to fighting but does not specify a settlement.",
		rationaleHe: "הבית קורא במפורש להפסיק להילחם, בלי להציע הסדר.",
	},
	"wc::היינו מסטולים (hayinu mastulim / we were stoned)": {
		category: "no_clear_resolution",
		confidence: "high",
		basis: "full_lyrics",
		evidence: "היינו מסטולים כשהקימו את גוש אמונים",
		rationaleEn:
			"The closing verse calls for protest, not for specific terms to end the conflict.",
		rationaleHe: "הבית האחרון קורא למחאה, אך אינו מציע תנאים לסיום הסכסוך.",
	},
	"yonatan kunda (יונתן קונדה)::אבא כדברא (aba kadabra)": {
		category: "no_clear_resolution",
		confidence: "high",
		basis: "full_lyrics",
		evidence: "אבא מה זה אזעקה? אבא מה זה הפגנה?",
		rationaleEn:
			"The song portrays a family's experience of war without calling for a resolution.",
		rationaleHe: "השיר מתאר חוויה של משפחה בזמן מלחמה, בלי לקרוא לפתרון מסוים.",
	},
	"yonatan kunda (יונתן קונדה)::באיזה צד? (be'eize tzad? / which side?)": {
		category: "no_clear_resolution",
		confidence: "high",
		basis: "full_lyrics",
		evidence: "בצד של הירוק – או בצד של הקו?",
		rationaleEn:
			"The duet questions binary loyalties without advancing a position on how to end the conflict.",
		rationaleHe:
			"הדואט מערער על חלוקה לשני מחנות, בלי לנקוט עמדה ברורה לגבי סיום הסכסוך.",
	},
	"yonatan kunda (יונתן קונדה)::משאלה / ما شاء الله (mish'ala / wish)": {
		category: "peaceful_resolution",
		confidence: "high",
		basis: "full_lyrics",
		evidence: "احنا سوا في هاذ",
		rationaleEn:
			"The bilingual refrain treats living together as the response to destruction, without proposing a settlement.",
		rationaleHe:
			"הפזמון הדו־לשוני מציג חיים משותפים כתשובה להרס, בלי להציע הסדר.",
	},
	"yonatan kunda (יונתן קונדה)::אובדי אדמה (ovdei adama / lost of the land)": {
		category: "peaceful_resolution",
		confidence: "high",
		basis: "full_lyrics",
		evidence: "שלא נמשיך לחיות בך על חרב",
		rationaleEn:
			"The song urges people to stop living by the sword and prays for everyone between the river and the sea.",
		rationaleHe:
			"השיר קורא להפסיק לחיות על החרב ומתפלל לרפואת כל יושבי הארץ בין הירדן לים.",
	},
	"yonatan kunda (יונתן קונדה)::מי מכאן? (mi mikan? / who is from here?)": {
		category: "no_clear_resolution",
		confidence: "high",
		basis: "full_lyrics",
		evidence: "מי שגר כאן? מי שנגרר לכאן?",
		rationaleEn:
			"The questions complicate claims to belonging without proposing a way to end the conflict.",
		rationaleHe:
			"השאלות מציגות את המורכבות שבטענות לשייכות, בלי להציע דרך לסיים את הסכסוך.",
	},
	"abul3ees (أبو العيس)::s7eet (صحيت ما ماليش)": {
		category: "no_clear_resolution",
		confidence: "medium",
		basis: "full_lyrics",
		evidence: "الدار إنهدت",
		rationaleEn:
			"The verse links Jerusalem to an image of demolition without proposing a political resolution.",
		rationaleHe: "הבית קושר בין ירושלים להריסת בית, בלי להציע הסדר מדיני.",
	},
	"bigsam (بيج سام)::حارتي (harti / my neighborhood)": {
		category: "no_clear_resolution",
		confidence: "high",
		basis: "full_lyrics",
		evidence: "دبحنا الطغيان وسنين الاستيطان",
		rationaleEn:
			"The chorus links neighborhood loss to years of settlement but does not propose a political resolution.",
		rationaleHe:
			"הפזמון קושר את אובדן השכונה לשנות התנחלות, אך אינו מציע הסדר מדיני.",
	},
	"aner (ענר)::יונה (yona / dove)": {
		category: "peaceful_resolution",
		confidence: "high",
		rationaleEn:
			"The narrator rejects taking up arms as a route to belonging and wishes for quiet, without proposing a settlement.",
		rationaleHe:
			"הדובר אינו רואה בנשיאת נשק דרך להרגיש שייך, והוא מייחל לשקט בלי להציע הסדר.",
		evidence: "שנים אני חולם לראות הכל פה שקט",
	},
	"aner (ענר)::עגלה בירידה (agala beyeridah / cart rolling downhill)": {
		category: "no_clear_resolution",
		confidence: "high",
		rationaleEn:
			"The song critiques a culture of war but does not propose a conflict settlement.",
		rationaleHe: "השיר מותח ביקורת על תרבות מלחמה, אך אינו מציע הסדר לסכסוך.",
		evidence: "תרבות מלחמה זה לחיות או למות בחיים על החרב",
	},
	"aner (ענר)::נשאר מאחור (nishar meachor / left behind)": {
		category: "no_clear_resolution",
		confidence: "high",
		rationaleEn:
			"The lyrics question individual military duty without advancing a collective political solution.",
		rationaleHe:
			"המילים מטילות ספק בחובת השירות של היחיד בלי להציע פתרון מדיני כולל.",
		evidence: "אולי עריק זה פשוט נאמנות לעצמך",
	},
	"aner (ענר)::מאמין סתם (ma'amin stam / just believe)": {
		category: "no_clear_resolution",
		confidence: "medium",
		rationaleEn:
			"The quoted lyrics reject hatred and appeal to humanity without specifying a settlement.",
		rationaleHe:
			"המילים המצוטטות דוחות שנאה ופונות לאנושיות המשותפת בלי לפרט הסדר מדיני.",
		evidence: "למה כל המלחמה הרי בניכם מתים?",
	},
	"roy kornblum (רוי קורנבלום)::hey jew": {
		category: "no_clear_resolution",
		confidence: "high",
		basis: "full_lyrics",
		rationaleEn:
			"The verse makes a historical claim and calls for openly expressing Jewish identity, but proposes no settlement or future borders.",
		rationaleHe:
			"הבית מעלה טענה היסטורית וקורא לבטא זהות יהודית בגאווה, אך אינו מציע הסדר או גבולות עתידיים.",
		evidence: "They'll call it war crimes, or Palestine, or the IDF",
	},
	"alia sharrief, ahmed muin abu amsha & gaza birds singing::drone song (drones)":
		{
			category: "no_clear_resolution",
			confidence: "medium",
			basis: "full_lyrics",
			rationaleEn:
				"This rendition calls for solidarity and change without spelling out a conflict settlement.",
			rationaleHe: "הגרסה קוראת לסולידריות ולשינוי בלי לפרט הסדר לסכסוך.",
			evidence: "What's that flying in the air? A drone?",
		},
	"regev baruch (רגב ברוך)::שואת עזה (sho'at aza / the gaza holocaust)": {
		category: "no_clear_resolution",
		confidence: "high",
		rationaleEn:
			"The track calls for recognition, remembrance and accountability without setting out a political settlement.",
		rationaleHe:
			"הרצועה קוראת להכרה, להנצחה ולמתן דין וחשבון, אך אינה מתווה הסדר מדיני.",
		evidence: "יש היום בעזה כמה אלפי ירדן ביבסים",
	},
	"free radicals::checkpoint / dompass / hajiz": {
		category: "exclusive_or_opposed",
		confidence: "medium",
		rationaleEn:
			"Prince Alfarra rejects peace under the conditions he describes and tells those he addresses not to expect to remain there forever.",
		rationaleHe:
			"פרינס אלפארה דוחה שלום בתנאים שהוא מתאר ואומר למי שאליהם הוא פונה שלא יצפו להישאר שם לנצח.",
		evidence: "wish peace or surrender to its tyranny?",
	},
	"heartbeat::bukra fi mishmish": {
		category: "peaceful_resolution",
		confidence: "medium",
		rationaleEn:
			"The verses envision people living together after walls come down, without proposing a political structure.",
		rationaleHe:
			"בתי השיר מדמיינים חיים משותפים לאחר נפילת החומות, בלי להציע מבנה מדיני.",
		evidence: "We'll break down the walls",
	},
	"heartbeat::the wall": {
		category: "no_clear_resolution",
		confidence: "high",
		rationaleEn:
			"The song objects to separation and fear but does not describe a settlement.",
		rationaleHe: "השיר מתנגד להפרדה ולפחד, אך אינו מתאר הסדר מדיני.",
		evidence: "The wall is built to keep us apart.",
	},
	"heartbeat::city rising": {
		category: "no_clear_resolution",
		confidence: "high",
		rationaleEn:
			"The chorus favors a collective voice over gunfire, but the song does not propose a resolution to the conflict.",
		rationaleHe:
			"הפזמון מעדיף קול משותף על פני ירי, אך השיר אינו מציע פתרון לסכסוך.",
		evidence: "a sound that is stronger than the gun",
	},
	"shabjdeed (شبجديد)::seer sa3 (سير صاع)": {
		category: "no_clear_resolution",
		confidence: "high",
		rationaleEn:
			"The fictional narrator is stopped by a soldier; the lyrics do not set out a political settlement.",
		rationaleHe:
			"חייל עוצר את הדובר בסצנה הבדיונית; המילים אינן מתוות הסדר מדיני.",
		evidence: "كل يوم نرجع متر ورا",
	},
	"danny jin::bisan": {
		category: "no_clear_resolution",
		confidence: "high",
		rationaleEn:
			"The verse connects diaspora and restricted movement without proposing a political settlement.",
		rationaleHe: "הבית קושר בין עקירה להגבלות תנועה בלי להציע הסדר מדיני.",
		evidence: "I ain't got no Visa",
	},
	"hicats sam::fear": {
		category: "no_clear_resolution",
		confidence: "high",
		rationaleEn:
			"The Gaza reinterpretation personifies war and describes traumatic memories without proposing a political resolution.",
		rationaleHe:
			"העיבוד מעזה מאניש את המלחמה ומתאר זיכרונות טראומטיים בלי להציע פתרון מדיני.",
		evidence: "Hello War, my old friend",
	},
	"bashar murad (بشار مراد)::itsahell!": {
		category: "peaceful_resolution",
		confidence: "high",
		rationaleEn:
			"The spoken passage imagines equal freedom across religious and other identities without prescribing borders or a state arrangement.",
		rationaleHe:
			"בקטע המדובר מתוארת חירות שווה לבעלי זהויות שונות, ללא קביעת גבולות או מבנה מדיני.",
		evidence: "I dream of a place where we are all free",
	},
	"fawzi & al nather::visa (فيزا)": {
		category: "no_clear_resolution",
		confidence: "high",
		rationaleEn:
			"The lyrics criticize travel and touring barriers without proposing a political settlement.",
		rationaleHe:
			"המילים מבקרות מגבלות נסיעה והופעות בחו״ל, בלי להציע הסדר מדיני.",
		evidence: "بعمان اصبح فنان بس الجسر بيعرفناش",
	},
	"noam tsuriely (נועם צוריאלי)::מי אתה (mi ata / who are you?)": {
		category: "no_clear_resolution",
		confidence: "high",
		basis: "full_lyrics",
		rationaleEn:
			"The lyrics describe the personal cost of returning from war, not a political settlement.",
		rationaleHe:
			"המילים מתארות את המחיר האישי של החזרה מהמלחמה, ולא מציעות הסדר מדיני.",
		evidence: "אבל מי שאני מכיר יצא למלחמה ולא חזר",
	},
	"ravid plotnik (רביד פלוטניק)::גלות לוס אנג'לס (galut los angeles / los angeles exile)":
		{
			category: "no_clear_resolution",
			confidence: "high",
			rationaleEn:
				"The lyrics ask what it costs to stay attached to a homeland but offer no settlement.",
			rationaleHe:
				"המילים שואלות מה מחיר הקשר למולדת, אך אינן מציעות הסדר מדיני.",
			evidence: "מה מחיר האדמה? דם ומלחמה",
		},
	"wari & abhmada::naja (نجا / survived)": {
		category: "no_clear_resolution",
		confidence: "high",
		rationaleEn:
			"The lyrics describe checkpoints and wartime survival without proposing a political resolution.",
		rationaleHe:
			"המילים מתארות מחסומים והישרדות במלחמה, בלי להציע פתרון מדיני.",
		evidence: "مش ناقصنا حاجز نقطة تفتيش",
	},
	"wari::baseta": {
		category: "no_clear_resolution",
		confidence: "high",
		rationaleEn:
			"The refrain describes blocked travel without proposing a political settlement.",
		rationaleHe: "הפזמון מתאר דרכי יציאה חסומות בלי להציע הסדר מדיני.",
		evidence: "لا طُلنا معبر ولا مينا",
	},
	"wari::7bib allah (حبيب الله)": {
		category: "no_clear_resolution",
		confidence: "high",
		rationaleEn:
			"The lyrics describe living through bombardment without proposing a political settlement.",
		rationaleHe: "המילים מתארות חיים תחת הפגזה בלי להציע הסדר מדיני.",
		evidence: "توصفني ؟ فش وصِف من تحت القَصِف",
	},
	"haykal (هيكل)::innahu": {
		category: "exclusive_or_opposed",
		confidence: "high",
		rationaleEn:
			"The lyrics frame the West, not Israel alone, as the 'greatest enemy' that must fall and use jihad/victory-or-martyrdom language; they do not discuss two states.",
		rationaleHe:
			"המילים מציגות את המערב, ולא את ישראל לבדה, כ'אויב הגדול' שצריך ליפול ומשתמשות בשפת ג'יהאד/ניצחון או שאהידות; אין בהן עמדה על שתי מדינות.",
		evidence: "الغرب العدو الاكبر. لليش عينيكم عالمقاومة؟",
	},
	"antara (عنترة)::هنا هناك (hona honak / here and there)": {
		category: "no_clear_resolution",
		confidence: "high",
		rationaleEn:
			"The reconciliation lyrics concern the internal Fatah-Hamas split, not an Israeli-Palestinian political settlement.",
		rationaleHe:
			"מילות הפיוס מתייחסות לפילוג הפנימי בין פתח לחמאס, לא להסדר מדיני ישראלי-פלסטיני.",
	},
	"quami (קוואמי)::רשימת דרישות (reshimat drishot / list of demands)": {
		category: "no_clear_resolution",
		confidence: "high",
		rationaleEn:
			"The equal-rights demand belongs to the 2011 Israeli social protest and does not propose an Israeli-Palestinian settlement.",
		rationaleHe:
			"דרישת שוויון הזכויות שייכת למחאה החברתית של 2011 ואינה מציעה הסדר ישראלי-פלסטיני.",
	},
	"stormtrap / asifeh (عاصفة)::سوء التفاهم (su' tafahum / misunderstanding)": {
		category: "no_clear_resolution",
		confidence: "high",
		rationaleEn:
			"The unity lyrics address Palestinian internal division and self-protection, not a shared Israeli-Palestinian resolution.",
		rationaleHe:
			"מילות האחדות מתייחסות לפילוג הפלסטיני הפנימי ולהגנה עצמית, לא לפתרון ישראלי-פלסטיני משותף.",
	},
	"daboor (دابور)::dolab (دولاب)": {
		category: "no_clear_resolution",
		confidence: "high",
		basis: "full_lyrics",
		rationaleEn:
			"The lyrics mention Silwan and Mohammed Deif without proposing a settlement.",
		rationaleHe:
			"השיר מזכיר את סילוואן ואת מוחמד דף, אך אינו מציע הסדר לסכסוך.",
		evidence: "ع سطوح في نص سلوان",
	},
	"lior ben-hur::there is another way": {
		category: "peaceful_resolution",
		confidence: "high",
		basis: "full_lyrics",
		rationaleEn:
			"The song calls for peace and justice without proposing a two-state arrangement.",
		rationaleHe: "השיר קורא לחיים בשלום ובצדק, אך אינו מציע חלוקה לשתי מדינות.",
		evidence: "عالم واحد بلا حدود و العدل يسود",
	},
	"fawzi (فوزي)::ma6a6 (مطاط)": {
		category: "no_clear_resolution",
		confidence: "high",
		basis: "full_lyrics",
		rationaleEn:
			"The references to the Intifada and curfew describe lived conditions, not a settlement.",
		rationaleHe:
			"האזכור של האינתיפאדה והעוצר מתאר חוויית חיים, ולא מציע הסדר מדיני.",
		evidence: "مواليد الانتفاضة منع تجوال",
	},
	"fawzi (فوزي)::jiftlek (جفتلك)": {
		category: "no_clear_resolution",
		confidence: "high",
		basis: "full_lyrics",
		rationaleEn:
			"The contrast between a checkpoint crossing and imagined freedom does not amount to a settlement proposal.",
		rationaleHe:
			"הניגוד בין המעבר במחסום לחופש שבדמיון אינו הופך להצעה להסדר מדיני.",
		evidence: "في خيالي اطير",
	},
	"hatikva 6 (התקווה 6)::ויהי אור (vayehi or / let there be light)": {
		category: "peaceful_resolution",
		confidence: "high",
		basis: "full_lyrics",
		evidence: "וכולם יחזרו הביתה ולא נדע עוד מלחמה",
		rationaleEn:
			"The closing wish imagines everyone returning home and an end to war, without specifying a political settlement.",
		rationaleHe:
			"בסיום השיר מופיעה תקווה שכולם יחזרו הביתה ושלא תהיה עוד מלחמה, בלי לציין הסדר מדיני.",
	},
	"hatikva 6 (התקווה 6)::חופשת מלחמה (chufshat milchama / wartime break)": {
		category: "no_clear_resolution",
		confidence: "high",
		basis: "full_lyrics",
		evidence: "ומה ציפורים עושות כשיש אזעקה",
		rationaleEn:
			"Children's questions describe daily life during wartime rather than proposing a way to resolve the conflict.",
		rationaleHe:
			"שאלות הילדים מתארות את החיים בזמן מלחמה ולא מציעות דרך ליישוב הסכסוך.",
	},
	"invincible::no compromises": {
		category: "no_clear_resolution",
		confidence: "medium",
		basis: "full_lyrics",
		evidence: "Apartheid wall / It's called a security fence",
		rationaleEn:
			"The verse criticizes the barrier, then broadens into a general vision of not having to fight; it does not describe what ending the Israeli–Palestinian conflict would mean.",
		rationaleHe:
			"הבית מבקר את הגדר ובהמשך מציג תקווה כללית ליום שבו לא יהיה עוד צורך להיאבק, בלי לתאר מה יהיה פירוש סיום הסכסוך הישראלי־פלסטיני.",
	},
	"invincible::people not places": {
		category: "no_clear_resolution",
		confidence: "high",
		basis: "full_lyrics",
		evidence: "But I see a man standing with a key and a deed in his hand",
		rationaleEn:
			"The song foregrounds displacement and the right of return without describing a political settlement for both peoples.",
		rationaleHe:
			"השיר מדגיש את העקירה ואת זכות השיבה, בלי לתאר הסדר מדיני לשני העמים.",
	},
	"yair elitzur (יאיר אלייצור)::אין נחמה (ein nechama / no consolation)": {
		category: "no_clear_resolution",
		confidence: "high",
		basis: "full_lyrics",
		evidence: "אין שום נחמה יותר עכשיו רק גאולה",
		rationaleEn:
			"The lyric seeks religious redemption in wartime rather than proposing a political settlement.",
		rationaleHe:
			"המילים מבקשות גאולה במובן הדתי בזמן מלחמה ואינן מציעות הסדר מדיני.",
	},
	"yair elitzur (יאיר אלייצור)::המלחמה האחרונה (hamilchama haacharona / the last war)":
		{
			category: "peaceful_resolution",
			confidence: "high",
			basis: "full_lyrics",
			evidence: "אני מתפלל שזאת תהיה המלחמה האחרונה",
			rationaleEn:
				"The chorus explicitly wishes for an end to war without naming a political settlement.",
			rationaleHe:
				"הפזמון מביע במפורש תקווה לסיום המלחמות, בלי להציע הסדר מדיני.",
		},
	"big rigs::falasteen flow": {
		category: "insufficient_evidence",
		confidence: "low",
		basis: "catalog_excerpt",
		rationaleEn:
			"The verified excerpt imagines children laughing; it does not describe a political settlement.",
		rationaleHe: "הקטע שאומת מדמיין ילדים צוחקים, אך אינו מתאר הסדר מדיני.",
		evidence: "The victory will be the children's laughter.",
	},
	"urthboy & moe omran::father": {
		category: "no_clear_resolution",
		confidence: "high",
		rationaleEn:
			"The song expresses empathy and grief without putting forward a political resolution.",
		rationaleHe: "השיר מביע אמפתיה ואבל, בלי להציע פתרון מדיני.",
		evidence: "مفتاح البيت بقلبي",
	},
	"maysa daw & tamer nafar (ميسا ضو وتامر نفار)::تعال معي (ta’al ma’i / come with me)":
		{
			category: "peaceful_resolution",
			confidence: "high",
			rationaleEn:
				"The recurring plea for a country without wars expresses a peaceful aspiration without a two-state proposal.",
			rationaleHe:
				"הבקשה החוזרת למדינה בלי מלחמות מבטאת שאיפה לשלום בלי להציע פתרון של שתי מדינות.",
			evidence: "عن دولة بدون حروب",
		},
	"maysa daw (ميسا ضو)::enough": {
		category: "no_clear_resolution",
		confidence: "high",
		basis: "full_lyrics",
		rationaleEn:
			"The lyrics challenge deprivation and loss of homes without proposing a political settlement.",
		rationaleHe:
			"המילים מוחות על שלילת זכויות ואובדן בתים בלי להציע הסדר מדיני.",
		evidence: "مين هادم داري؟",
	},
	"sruli broncher (שרולי ברונכר)::די! (dai! / enough!)": {
		category: "no_clear_resolution",
		confidence: "high",
		basis: "full_lyrics",
		evidence: "לא נכנע מול מחבל",
		rationaleEn:
			"The song urges resistance to attacks without proposing a way to end the conflict.",
		rationaleHe: "השיר קורא לעמוד מול הפיגועים, בלי להציע דרך לסיום הסכסוך.",
	},
	"kosha dillz::bring the family home": {
		category: "peaceful_resolution",
		confidence: "high",
		basis: "full_lyrics",
		evidence: "I believe in coexisting",
		rationaleEn:
			"Alongside the call to bring hostages home, the verse endorses peace and coexistence without specifying a settlement.",
		rationaleHe:
			"לצד הקריאה להשבת החטופים, הבית מביע תמיכה בשלום ובחיים משותפים בלי לפרט הסדר מדיני.",
	},
	"avishai shua & hen neeman / grayman (אבישי שוע וחן נאמן / גריימן)::הר סיני (har sinai / mount sinai)":
		{
			category: "peaceful_resolution",
			confidence: "high",
			basis: "full_lyrics",
			evidence: "עם שלם דורש שלום",
			rationaleEn:
				"The verse puts fighting before peace for now, but the closing lines explicitly call for peace without specifying a settlement.",
			rationaleHe:
				"הבית מעדיף לחימה על פני שלום לעת עתה, אך שורות הסיום קוראות במפורש לשלום בלי לפרט הסדר מדיני.",
		},
};

type EvidenceBasis =
	| "full_lyrics"
	| "partial_lyrics"
	| "catalog_excerpt"
	| "unavailable";
type ClassificationCategory =
	| "explicit_two_state"
	| "peaceful_resolution"
	| "no_clear_resolution"
	| "exclusive_or_opposed"
	| "insufficient_evidence";
type Confidence = "high" | "medium" | "low";

type LyricsCacheEntry = {
	url?: string;
	status?: number;
	strategy: string;
	blocked: boolean;
	text: string;
	textLength: number;
	fetchedAt: string;
};

type Classification = {
	id?: number;
	key: string;
	category: ClassificationCategory;
	confidence: Confidence;
	rationaleEn: string;
	rationaleHe: string;
	evidence: string;
};

type ClassificationCacheEntry = Classification & {
	model: string;
	createdAt: string;
};

function songKey(song: Pick<FileSong, "artist" | "name">): string {
	return `${song.artist}::${song.name}`.normalize("NFC").toLowerCase();
}

function decodeEntities(value: string): string {
	const named: Record<string, string> = {
		amp: "&",
		apos: "'",
		copy: "",
		gt: ">",
		laquo: "«",
		ldquo: "“",
		lsaquo: "‹",
		lsquo: "‘",
		lt: "<",
		mdash: "—",
		nbsp: " ",
		ndash: "–",
		quot: '"',
		raquo: "»",
		rdquo: "”",
		reg: "",
		rsaquo: "›",
		rsquo: "’",
		trade: "",
	};
	return value.replace(/&(#x?[0-9a-f]+|[a-z]+);/gi, (match, entity) => {
		const lower = String(entity).toLowerCase();
		if (lower.startsWith("#x")) {
			const code = Number.parseInt(lower.slice(2), 16);
			return Number.isFinite(code) ? String.fromCodePoint(code) : match;
		}
		if (lower.startsWith("#")) {
			const code = Number.parseInt(lower.slice(1), 10);
			return Number.isFinite(code) ? String.fromCodePoint(code) : match;
		}
		return named[lower] ?? match;
	});
}

function normalizeText(value: string): string {
	return decodeEntities(value)
		.replace(/\r\n?/g, "\n")
		.replace(/[\t ]+/g, " ")
		.replace(/ *\n */g, "\n")
		.replace(/\n{3,}/g, "\n\n")
		.trim();
}

function htmlToText(html: string): string {
	return normalizeText(
		html
			.replace(/<!--[\s\S]*?-->/g, " ")
			.replace(/<script\b[\s\S]*?<\/script>/gi, " ")
			.replace(/<style\b[\s\S]*?<\/style>/gi, " ")
			.replace(/<svg\b[\s\S]*?<\/svg>/gi, " ")
			.replace(/<noscript\b[\s\S]*?<\/noscript>/gi, " ")
			.replace(/<br\s*\/?\s*>/gi, "\n")
			.replace(
				/<\/(?:p|div|section|article|main|aside|header|footer|li|tr|td|th|h[1-6]|blockquote|pre)>/gi,
				"\n",
			)
			.replace(/<[^>]+>/g, " "),
	);
}

function extractJsonLdLyrics(html: string): string[] {
	const blocks = [
		...html.matchAll(
			/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi,
		),
	];
	const found: string[] = [];

	const visit = (value: unknown): void => {
		if (Array.isArray(value)) {
			for (const item of value) visit(item);
			return;
		}
		if (!value || typeof value !== "object") return;
		const record = value as Record<string, unknown>;
		const type = record["@type"];
		const types = Array.isArray(type) ? type : [type];
		const isMusic = types.some(
			(item) =>
				typeof item === "string" &&
				/music|composition|creativework/i.test(item),
		);
		if (isMusic && typeof record.lyrics === "string") {
			found.push(record.lyrics);
		}
		if (isMusic && typeof record.text === "string") {
			found.push(record.text);
		}
		if (
			record.lyrics &&
			typeof record.lyrics === "object" &&
			typeof (record.lyrics as Record<string, unknown>).text === "string"
		) {
			found.push((record.lyrics as Record<string, unknown>).text as string);
		}
		for (const nested of Object.values(record)) {
			if (nested && typeof nested === "object") visit(nested);
		}
	};

	for (const block of blocks) {
		try {
			visit(JSON.parse(decodeEntities(block[1]).trim()));
		} catch {
			// Some publishers emit invalid JSON-LD; generic extraction still applies.
		}
	}
	return found.map(normalizeText).filter((text) => text.length > 120);
}

function extractTab4u(html: string): string[] {
	const rows = [
		...html.matchAll(
			/<td[^>]+class=["'][^"']*song_only[^"']*["'][^>]*>([\s\S]*?)<\/td>/gi,
		),
	]
		.map((match) => htmlToText(match[1]))
		.filter(Boolean);
	return rows.length > 2 ? [rows.join("\n")] : [];
}

function extractBandcamp(html: string): string[] {
	const match = html.match(/data-tralbum=["']([^"']+)["']/i);
	if (!match) return [];
	try {
		const data = JSON.parse(decodeEntities(match[1])) as {
			trackinfo?: { lyrics?: string | null }[];
		};
		return (data.trackinfo ?? [])
			.map((track) => normalizeText(track.lyrics ?? ""))
			.filter((text) => text.length > 120);
	} catch {
		return [];
	}
}

function extractLyricsSections(html: string): string[] {
	return [
		...html.matchAll(
			/<section[^>]+(?:aria-label|class|id)=["'][^"']*(?:song lyrics|מילות השיר|lyrics?)[^"']*["'][^>]*>([\s\S]*?)<\/section>/gi,
		),
	]
		.map((match) => htmlToText(match[1]))
		.filter((text) => text.length > 120);
}

function extractTextFragmentWindow(text: string, rawUrl: string): string {
	try {
		const hash = new URL(rawUrl).hash;
		if (!hash.includes(":~:text=")) return "";
		const fragment = decodeURIComponent(hash.split(":~:text=")[1] ?? "")
			.split(/[,&]/)[0]
			.trim();
		if (fragment.length < 8) return "";
		const index = text.indexOf(fragment);
		if (index < 0) return "";
		const rest = text.slice(index);
		const terminators = [
			rest.search(/\nSource\s*:/i),
			rest.search(/\n(?:Song|Video)\s+/i),
		].filter((position) => position > 900);
		const end =
			terminators.length > 0 ? Math.min(...terminators) : MAX_LYRICS_CHARS;
		return rest.slice(0, Math.min(end, MAX_LYRICS_CHARS)).trim();
	} catch {
		return "";
	}
}

function extractSongTitleWindow(text: string, song?: FileSong): string {
	if (!song) return "";
	const variants = splitTitleVariants(song.name)
		.map((variant) => variant.trim())
		.filter((variant) => variant.length >= 4)
		.sort((a, b) => b.length - a.length);
	const lowerText = text.toLowerCase();
	for (const variant of variants) {
		const index = lowerText.indexOf(variant.toLowerCase());
		if (index < 0) continue;
		const rest = text.slice(index);
		const terminators = [
			rest.search(/\nSource\s*:/i),
			rest.search(/\n(?:Song|Video)\s+/i),
		].filter((position) => position > 900);
		const end =
			terminators.length > 0 ? Math.min(...terminators) : MAX_LYRICS_CHARS;
		return rest.slice(0, Math.min(end, MAX_LYRICS_CHARS)).trim();
	}
	return "";
}

function lineScore(line: string): number {
	const length = line.trim().length;
	if (length < 12 || length > 180) return 0;
	if (
		/https?:|www\.|copyright|all rights reserved|subscribe|sign in|log in|cookie/i.test(
			line,
		)
	)
		return 0;
	if (/^(home|artists?|browse|charts?|search|menu|advertisement)/i.test(line))
		return 0;
	const letters = (line.match(/[\p{L}]/gu) ?? []).length;
	return Math.min(length, 100) + letters;
}

function extractLargestLyricWindow(text: string): string {
	const lines = text
		.split("\n")
		.map((line) => line.trim())
		.filter(Boolean);
	if (lines.length === 0) return "";

	const windowSize = 24;
	let bestStart = 0;
	let bestScore = 0;
	for (let start = 0; start < lines.length; start++) {
		let score = 0;
		for (
			let index = start;
			index < Math.min(start + windowSize, lines.length);
			index++
		) {
			score += lineScore(lines[index]);
		}
		if (score > bestScore) {
			bestScore = score;
			bestStart = start;
		}
	}

	if (bestScore < 500) return "";
	const selected: string[] = [];
	for (let index = bestStart; index < lines.length; index++) {
		const line = lines[index];
		if (
			selected.length > 12 &&
			lineScore(line) === 0 &&
			/^\S{1,18}$/.test(line)
		)
			break;
		selected.push(line);
		if (selected.join("\n").length > MAX_LYRICS_CHARS) break;
	}
	return selected.join("\n").slice(0, MAX_LYRICS_CHARS).trim();
}

function isBlocked(html: string, status: number): boolean {
	return (
		status === 403 ||
		/radware block page|client challenge|scrrrr|make sure you're a human|just a moment|checking your browser|verify you are human|cf-chl|attention required|access denied/i.test(
			html.slice(0, 20_000),
		)
	);
}

function normalizedLyricsUrl(rawUrl: string): string {
	try {
		const url = new URL(rawUrl);
		if (url.hostname.endsWith("nagnu.co.il")) {
			url.pathname = url.pathname.replace(
				/\/(?:%D7%90%D7%A7%D7%95%D7%A8%D7%93%D7%99%D7%9D|אקורדים)(?:\/.*)?$/iu,
				"",
			);
		}
		return url.toString();
	} catch {
		return rawUrl;
	}
}

function isMetadataOnlyLink(url: string): boolean {
	try {
		const host = new URL(url).hostname.replace(/^www\./, "");
		return [
			"bagels.tv",
			"downloadmp3flac.com",
			"ice.co.il",
			"soundcloud.com",
			"youtu.be",
			"youtube.com",
		].includes(host);
	} catch {
		return false;
	}
}

async function fetchLyrics(
	rawUrl: string,
	song?: FileSong,
): Promise<LyricsCacheEntry> {
	const url = normalizedLyricsUrl(rawUrl);
	if (isMetadataOnlyLink(url)) {
		return {
			url,
			strategy: "metadata_only_link",
			blocked: false,
			text: "",
			textLength: 0,
			fetchedAt: new Date().toISOString(),
		};
	}
	try {
		const controller = new AbortController();
		const timeout = setTimeout(() => controller.abort(), 20_000);
		const response = await fetch(url, {
			headers: {
				accept: "text/html,application/xhtml+xml",
				"user-agent": USER_AGENT,
			},
			redirect: "follow",
			signal: controller.signal,
		});
		clearTimeout(timeout);
		const html = await response.text();
		const blocked = isBlocked(html, response.status);
		if (!response.ok || blocked) {
			return {
				url,
				status: response.status,
				strategy: blocked ? "blocked" : "http_error",
				blocked,
				text: "",
				textLength: 0,
				fetchedAt: new Date().toISOString(),
			};
		}

		const strategies: [string, string[]][] = [
			["json_ld", extractJsonLdLyrics(html)],
			["lyrics_section", extractLyricsSections(html)],
			["tab4u_song_only", extractTab4u(html)],
			["bandcamp_tralbum", extractBandcamp(html)],
		];
		for (const [strategy, matches] of strategies) {
			const text = matches.sort((a, b) => b.length - a.length)[0] ?? "";
			if (text.length > 120) {
				return {
					url,
					status: response.status,
					strategy,
					blocked,
					text: text.slice(0, MAX_LYRICS_CHARS),
					textLength: text.length,
					fetchedAt: new Date().toISOString(),
				};
			}
		}

		const plainText = htmlToText(html);
		const fragmentWindow = extractTextFragmentWindow(plainText, url);
		const titleWindow = fragmentWindow
			? ""
			: extractSongTitleWindow(plainText, song);
		const fallback =
			fragmentWindow || titleWindow || extractLargestLyricWindow(plainText);
		return {
			url,
			status: response.status,
			strategy: fragmentWindow
				? "text_fragment"
				: titleWindow
					? "title_window"
					: fallback
						? "text_window"
						: "none",
			blocked,
			text: fallback,
			textLength: fallback.length,
			fetchedAt: new Date().toISOString(),
		};
	} catch {
		return {
			url,
			strategy: "fetch_error",
			blocked: false,
			text: "",
			textLength: 0,
			fetchedAt: new Date().toISOString(),
		};
	}
}

function readJsonFile<T>(path: string, fallback: T): T {
	if (!existsSync(path)) return fallback;
	try {
		return JSON.parse(readFileSync(path, "utf8")) as T;
	} catch {
		return fallback;
	}
}

async function mapPool<T, R>(
	items: T[],
	size: number,
	worker: (item: T, index: number) => Promise<R>,
): Promise<R[]> {
	const results = new Array<R>(items.length);
	let cursor = 0;
	await Promise.all(
		Array.from({ length: size }, async () => {
			while (cursor < items.length) {
				const index = cursor++;
				results[index] = await worker(items[index], index);
			}
		}),
	);
	return results;
}

function normalizeLoose(value: string): string {
	return value
		.normalize("NFKD")
		.replace(/[\u0300-\u036f]/g, "")
		.replace(/[’‘`´]/g, "'")
		.replace(/[^\p{L}\p{N}]+/gu, " ")
		.trim()
		.toLowerCase();
}

function splitArtistVariants(artist: string): string[] {
	const variants = new Set<string>();
	const outside = artist.replace(/\s*\([^)]*\)\s*/g, " ").trim();
	if (outside) variants.add(outside);
	for (const match of artist.matchAll(/\(([^)]+)\)/g)) {
		const value = match[1].trim();
		if (value) variants.add(value);
	}
	variants.add(artist.trim());
	return [...variants].filter(Boolean).slice(0, 3);
}

function splitTitleVariants(name: string): string[] {
	const variants = new Set<string>();
	const outside = name.replace(/\s*\([^)]*\)\s*/g, " ").trim();
	if (outside) variants.add(outside);
	for (const match of name.matchAll(/\(([^)]+)\)/g)) {
		for (const part of match[1].split("/")) {
			const value = part.trim();
			if (value && !/^\w+:$/.test(value)) variants.add(value);
		}
	}
	variants.add(name.trim());
	return [...variants].filter(Boolean).slice(0, 4);
}

function stripSyncedLyrics(value: string): string {
	return value
		.split("\n")
		.map((line) => line.replace(/^\[[0-9:.]+\]\s*/, "").trim())
		.filter(Boolean)
		.join("\n");
}

async function fetchLrclibLyrics(
	song: FileSong,
): Promise<LyricsCacheEntry | null> {
	const artists = splitArtistVariants(song.artist);
	const titles = splitTitleVariants(song.name);
	const queries: string[] = [];
	for (const artist of artists.slice(0, 2)) {
		for (const title of titles.slice(0, 2)) {
			queries.push(`${artist} ${title}`);
		}
	}
	const uniqueQueries = [...new Set(queries)].slice(0, 4);
	const artistNeedles = artists.map(normalizeLoose).filter(Boolean);
	const titleNeedles = titles.map(normalizeLoose).filter(Boolean);

	for (const query of uniqueQueries) {
		const url = `https://lrclib.net/api/search?${new URLSearchParams({ q: query })}`;
		try {
			const response = await fetch(url, {
				headers: { "user-agent": "conflict-bars-analysis/0.1" },
			});
			if (!response.ok) continue;
			const results = (await response.json()) as {
				id?: number;
				artistName?: string;
				trackName?: string;
				plainLyrics?: string | null;
				syncedLyrics?: string | null;
			}[];
			const match = results.find((result) => {
				const lyrics =
					result.plainLyrics || stripSyncedLyrics(result.syncedLyrics ?? "");
				if (!lyrics || lyrics.length < 120) return false;
				const resultArtist = normalizeLoose(result.artistName ?? "");
				const resultTitle = normalizeLoose(result.trackName ?? "");
				const artistMatch = artistNeedles.some(
					(needle) =>
						needle === resultArtist ||
						needle.includes(resultArtist) ||
						resultArtist.includes(needle),
				);
				const titleMatch = titleNeedles.some(
					(needle) =>
						needle === resultTitle ||
						needle.includes(resultTitle) ||
						resultTitle.includes(needle),
				);
				return artistMatch && titleMatch;
			});
			const lyrics =
				match?.plainLyrics || stripSyncedLyrics(match?.syncedLyrics ?? "");
			if (match && lyrics) {
				return {
					url: `https://lrclib.net/api/get/${match.id}`,
					status: 200,
					strategy: "lrclib",
					blocked: false,
					text: normalizeText(lyrics).slice(0, MAX_LYRICS_CHARS),
					textLength: lyrics.length,
					fetchedAt: new Date().toISOString(),
				};
			}
		} catch {
			// Try the next spelling variant.
		}
		await new Promise((resolve) => setTimeout(resolve, REQUEST_DELAY_MS));
	}
	return null;
}

function lyricCatalogEvidence(song: FileSong): string {
	return [
		song.lyric_sample?.hebrew,
		song.lyric_sample?.arabic,
		song.lyric_sample?.english_translation,
		song.context?.he,
		song.context?.en,
	]
		.filter(Boolean)
		.join("\n");
}

function evidenceBasis(entry: LyricsCacheEntry | undefined): EvidenceBasis {
	if ((entry?.textLength ?? 0) >= 700) return "full_lyrics";
	if ((entry?.textLength ?? 0) >= 180) return "partial_lyrics";
	return "catalog_excerpt";
}

function buildPrompt(
	batch: { song: FileSong; lyrics: string; basis: EvidenceBasis }[],
): string {
	const items = batch
		.map(({ song, lyrics, basis }, index) => {
			const catalog =
				lyricCatalogEvidence(song) || "No catalog excerpt available.";
			return `### Song ${index + 1}\nId: ${index + 1}\nKey: ${songKey(song)}\nTitle: ${song.name}\nArtist: ${song.artist}\nPublished: ${song.published_date}\nEvidence basis: ${basis}\n\nLyrics source text (may be complete, partial, noisy, or empty):\n${lyrics || "[unavailable]"}\n\nCatalog excerpt/context:\n${catalog}`;
		})
		.join("\n\n---\n\n");

	return `You classify Israeli/Palestinian hip-hop songs by the political resolution expressed in their lyrics. Be conservative, neutral, and evidence-based. Do not infer a detailed policy program from emotion, patriotism, trauma, or resistance alone.

Categories:
- explicit_two_state: clearly supports two states, two nation-states, partition, or Israeli and Palestinian sovereignty side by side.
- peaceful_resolution: explicitly aspires to peace, coexistence, mutual recognition, equality, a shared future, or ending violence, but does not specify two states.
- no_clear_resolution: conflict-related lyrics are present, but the song does not express an aspiration for a shared political resolution.
- exclusive_or_opposed: rejects compromise/coexistence or seeks exclusive control, expulsion/elimination, or violence as the desired resolution. Include explicit one-state/river-to-sea visions only when they negate Israeli-Palestinian two-state coexistence.
- insufficient_evidence: lyrics are unavailable, too fragmentary, or too ambiguous to classify.

Rules:
1. A call for freedom, independence, or end of occupation is not explicit_two_state. Count it as peaceful_resolution only when paired with peace, coexistence, mutual recognition, equality for both peoples, or a shared future.
2. A song can criticize both sides without proposing a resolution; that is no_clear_resolution.
3. Use full lyrics when present; otherwise use the excerpt/context and lower confidence when appropriate.
4. Return one object per input song, with the exact key unchanged.
5. id must be the numeric Id shown for the song. Return songs in input order.
6. rationaleEn and rationaleHe must each be one concise sentence, maximum 180 characters.
7. evidence must be a short exact lyric phrase of at most 110 characters when available; otherwise an empty string. Never return long lyric excerpts.
8. Do not reproduce full lyrics.

${items}`;
}

function schema() {
	return {
		type: "object",
		properties: {
			classifications: {
				type: "array",
				items: {
					type: "object",
					properties: {
						id: { type: "integer" },
						key: { type: "string" },
						category: {
							type: "string",
							enum: [
								"explicit_two_state",
								"peaceful_resolution",
								"no_clear_resolution",
								"exclusive_or_opposed",
								"insufficient_evidence",
							],
						},
						confidence: { type: "string", enum: ["high", "medium", "low"] },
						rationaleEn: { type: "string" },
						rationaleHe: { type: "string" },
						evidence: { type: "string" },
					},
					required: [
						"id",
						"key",
						"category",
						"confidence",
						"rationaleEn",
						"rationaleHe",
						"evidence",
					],
				},
			},
		},
		required: ["classifications"],
	};
}

async function classifyBatch(
	batch: { song: FileSong; lyrics: string; basis: EvidenceBasis }[],
): Promise<Classification[]> {
	const apiKey = process.env.GOOGLE_GENERATIVE_AI_API_KEY;
	const model = process.env.GOOGLE_CHAT_MODEL || "gemini-2.5-flash";
	if (!apiKey) throw new Error("GOOGLE_GENERATIVE_AI_API_KEY is not set");

	const response = await fetch(
		`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`,
		{
			method: "POST",
			headers: {
				"content-type": "application/json",
				"x-goog-api-key": apiKey,
			},
			body: JSON.stringify({
				contents: [{ parts: [{ text: buildPrompt(batch) }] }],
				generationConfig: {
					temperature: 0,
					responseMimeType: "application/json",
					responseSchema: schema(),
				},
			}),
		},
	);
	if (!response.ok) {
		throw new Error(`Gemini classification failed: ${response.status}`);
	}
	const payload = (await response.json()) as {
		candidates?: { content?: { parts?: { text?: string }[] } }[];
	};
	const text = payload.candidates?.[0]?.content?.parts?.[0]?.text;
	if (!text) throw new Error("Gemini returned no classification text");
	const parsed = JSON.parse(text) as { classifications?: Classification[] };
	return parsed.classifications ?? [];
}

function renderOutput(
	records: (Classification & { basis: EvidenceBasis; sourceUrl?: string })[],
): string {
	const entries = records
		.map(
			(record) => `\t${JSON.stringify(record.key)}: {
\t\tcategory: ${JSON.stringify(record.category)},
\t\tconfidence: ${JSON.stringify(record.confidence)},
\t\tevidenceBasis: ${JSON.stringify(record.basis)},
\t\tevidence: ${JSON.stringify(record.evidence)},
\t\tsourceUrl: ${JSON.stringify(record.sourceUrl)},
\t\trationale: {
\t\t\ten: ${JSON.stringify(record.rationaleEn)},
\t\t\the: ${JSON.stringify(record.rationaleHe)},
\t\t},
\t},`,
		)
		.join("\n");

	return `// Generated by scripts/build-solution-aspiration.ts.
// Classifications are interpretive annotations; source lyrics are not stored here.

export type SolutionAspirationCategory =
	| "explicit_two_state"
	| "peaceful_resolution"
	| "no_clear_resolution"
	| "exclusive_or_opposed"
	| "insufficient_evidence";

export type SolutionEvidenceBasis = "full_lyrics" | "partial_lyrics" | "catalog_excerpt" | "unavailable";

export type SolutionAspirationConfidence = "high" | "medium" | "low";

export interface SolutionAspirationAnnotation {
	category: SolutionAspirationCategory;
	confidence: SolutionAspirationConfidence;
	evidenceBasis: SolutionEvidenceBasis;
	evidence: string;
	sourceUrl?: string;
	rationale: { en: string; he: string };
}

export const solutionAspirationAnnotations: Record<
	string,
	SolutionAspirationAnnotation
> = {
${entries}
};
`;
}

async function main() {
	mkdirSync(cacheDir, { recursive: true });
	const songs = JSON.parse(readFileSync(songsPath, "utf8")) as FileSong[];
	const lyricsCache = readJsonFile<Record<string, LyricsCacheEntry>>(
		lyricsCachePath,
		{},
	);
	const classificationCache = readJsonFile<
		Record<string, ClassificationCacheEntry>
	>(classificationCachePath, {});

	const missingFetches = songs.filter(
		(song) =>
			song.links?.lyrics &&
			!REVIEWED_ANNOTATIONS[songKey(song)] &&
			!lyricsCache[songKey(song)],
	);
	if (missingFetches.length > 0) {
		console.log(`Fetching lyrics for ${missingFetches.length} songs`);
		await mapPool(missingFetches, FETCH_CONCURRENCY, async (song) => {
			lyricsCache[songKey(song)] = await fetchLyrics(
				song.links?.lyrics ?? "",
				song,
			);
			writeFileSync(lyricsCachePath, JSON.stringify(lyricsCache, null, 2));
			await new Promise((resolve) => setTimeout(resolve, REQUEST_DELAY_MS));
		});
	}

	const lrclibTargets = songs.filter((song) => {
		const key = songKey(song);
		if (REVIEWED_ANNOTATIONS[key]) return false;
		const entry = lyricsCache[key];
		return (
			(entry?.textLength ?? 0) < 180 &&
			entry?.strategy !== "lrclib" &&
			entry?.strategy !== "lrclib_none"
		);
	});
	if (lrclibTargets.length > 0) {
		console.log(
			`Searching LRCLIB for ${lrclibTargets.length} missing lyric texts`,
		);
		await mapPool(lrclibTargets, 3, async (song) => {
			const key = songKey(song);
			const match = await fetchLrclibLyrics(song);
			lyricsCache[key] = match ?? {
				url: song.links?.lyrics,
				strategy: "lrclib_none",
				blocked: false,
				text: "",
				textLength: 0,
				fetchedAt: new Date().toISOString(),
			};
			writeFileSync(lyricsCachePath, JSON.stringify(lyricsCache, null, 2));
		});
	}

	const inputs = songs.map((song) => {
		const key = songKey(song);
		const entry = lyricsCache[key];
		const review = REVIEWED_ANNOTATIONS[key];
		return {
			song,
			key,
			entry,
			review,
			lyrics: entry?.text ?? "",
			basis: review?.basis ?? evidenceBasis(entry),
		};
	});
	const basisCounts = inputs.reduce<Record<string, number>>((counts, input) => {
		counts[input.basis] = (counts[input.basis] ?? 0) + 1;
		return counts;
	}, {});
	console.log("Lyric evidence coverage:", basisCounts);

	const extractOnly = process.argv.includes("--extract-only");
	if (extractOnly) return;

	const model = process.env.GOOGLE_CHAT_MODEL || "gemini-2.5-flash";
	const smoke = process.argv.includes("--smoke");
	const uncached = inputs.filter((input) => {
		if (input.review) return false;
		const cached = classificationCache[input.key];
		return !cached || cached.model !== model;
	});
	const pending = smoke ? uncached.slice(0, BATCH_SIZE) : uncached;
	console.log(
		`Classifying ${pending.length} songs (${inputs.length - uncached.length} cached or reviewed)`,
	);

	for (let start = 0; start < pending.length; start += BATCH_SIZE) {
		const batch = pending.slice(start, start + BATCH_SIZE);
		const classifications = await classifyBatch(batch);
		if (classifications.length !== batch.length) {
			throw new Error(
				`Gemini returned ${classifications.length} classifications for ${batch.length} songs`,
			);
		}
		const byKey = new Map(classifications.map((item) => [item.key, item]));
		for (const [inputIndex, input] of batch.entries()) {
			const classification =
				classifications.find((item) => item.id === inputIndex + 1) ??
				byKey.get(input.key) ??
				classifications[inputIndex];
			if (!classification)
				throw new Error(`Missing classification for ${input.key}`);
			classificationCache[input.key] = {
				...classification,
				key: input.key,
				model,
				createdAt: new Date().toISOString(),
			};
		}
		writeFileSync(
			classificationCachePath,
			JSON.stringify(classificationCache, null, 2),
		);
		console.log(
			`Classified ${Math.min(start + BATCH_SIZE, pending.length)}/${pending.length}`,
		);
	}

	if (smoke) {
		console.log(
			"Smoke classification complete; not writing generated annotations.",
		);
		return;
	}

	const records = inputs.map((input) => {
		const classification = input.review ?? classificationCache[input.key];
		if (!classification) throw new Error(`No classification for ${input.key}`);
		const reviewed = {
			...classification,
			...MANUAL_REVIEW_OVERRIDES[input.key],
			key: input.key,
		};
		return {
			...reviewed,
			evidence: reviewed.evidence.slice(0, 110),
			basis: reviewed.basis ?? input.basis,
			sourceUrl: input.review?.sourceUrl ?? input.song.links?.lyrics,
		};
	});
	writeFileSync(outputPath, renderOutput(records));
	console.log(`Wrote ${records.length} annotations → ${outputPath}`);
}

main().catch((error) => {
	console.error(error);
	process.exit(1);
});
