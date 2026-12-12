export const translations = {
	en: {
		title: "Conflict Bars",
		subtitle: "Israeli and Palestinian hip-hop alongside historical context",
		passItOn: {
			titleLead: "Conflict",
			titleEmphasis: "Bars",
			archive: "Interactive hip-hop archive",
			cassetteAlt: "Conflict Bars mixtape over a cut-paper city skyline",
			subtitle:
				"A timeline of Israeli and Palestinian hip-hop alongside key events in the conflict.",
			explore: "Explore timeline",
			random: "Random track",
			artists: "Artists",
			events: "Historical events",
			years: "Release years",
			noDateRange: "Dates not available",
			chronologyKicker: "THE CHRONOLOGY",
			chronologyTitle: "Every year on the tape.",
			method:
				"Historical notes are filed under the year they start, with their full date ranges. Sharing a year does not imply a connection to a track.",
			searchNote:
				"Search and the leaning/decade filters apply to songs; historical notes remain in view.",
			viewLabel: "Show",
			all: "All",
			music: "Music",
			history: "History",
			status: "{{songs}} songs · {{events}} historical notes",
			yearNavigation: "Jump to a year",
			selectYear: "Select year",
			filedUnder: "Filed under {{year}} · start year",
			eventTitleFallback: "Historical event",
			hipHopEffectLabel: "Hip-hop impact",
			spectrumLeft: "← Left / Dissent",
			spectrumCenter: "Center / Critique",
			spectrumRight: "Right / Nationalist →",
			noSongsInYear: "No songs are listed in the archive for this year.",
			noHistoryInYear: "No historical notes start in this year in the archive.",
			noSongsFound: "No songs match these search and filter settings.",
			noSongMatch:
				"No songs match these search and filter settings. Historical notes are not filtered.",
			clearSongSearchAndFilters: "Clear song search and filters",
			noHistoryAvailable: "No historical notes are available in this archive.",
			emptyArchive:
				"No songs or historical notes are available in this archive yet.",
			trackOne: "track",
			trackMany: "tracks",
			historyOne: "historical note",
			historyMany: "historical notes",
			credits: "Image and type credits",
			eventArtCredit:
				"The event illustrations are AI-generated interpretations of places and objects associated with each event.",
			photoCredit:
				"Street photograph: “Graffiti Eilat street Tel Aviv.jpg” by Nizzan Cohen, own work; cropped and color-treated for this page under CC BY 4.0.",
			photoSourceLabel: "Photo source and license",
			photoLicenseLabel: "CC BY 4.0 license",
			haifaCredit:
				"Haifa harbor panorama by Equalhuman, cropped from the CC0 1.0 public-domain image.",
			haifaSourceLabel: "Haifa photograph source",
			cc0LicenseLabel: "CC0 1.0 license",
			ramonCredit:
				"Ramon Crater panorama by Ebfe, released worldwide into the public domain by the author.",
			ramonSourceLabel: "Ramon Crater source and release",
			fontCredit:
				"Gveret Levin and Instrument Serif are used under the SIL Open Font License 1.1.",
			fontLicenseLabel: "Full font license texts",
		},
		search: {
			label: "Search songs",
			placeholder: "Search songs by name, artist, or lyrics",
			noResults: "No songs match your search yet.",
			results: "Found {{count}} song(s)",
		},
		lyrics: "Lyrics",
		lyricExcerpt: {
			excerpt: "Lyric excerpt",
			original: "Original lyric",
			hebrew: "Hebrew translation",
			english: "English translation",
		},
		fullLyrics: {
			button: "Full lyrics",
			title: "Full lyrics",
			close: "Close lyrics",
			hebrew: "Hebrew",
			english: "English translation",
			missingHebrew: "Full Hebrew lyrics haven’t been added yet.",
			missingEnglish: "The full English translation hasn’t been added yet.",
			source: "Open lyrics source",
		},
		info: "Info",
		conflict: "Conflict",
		eventLabel: "Event",
		reason: "Reason",
		wikipedia: "Wikipedia",
		youtube: "YouTube",
		description: "Description",
		effects: "Effects",
		submitSongButton: "Submit a song",
		submitSongForm: {
			modalCloseAria: "Close submit song form",
			title: "Submit a Song",
			editTitle: "Suggest Song Edit",
			fields: {
				songName: "Song name *",
				artist: "Artist *",
				publishedDate: "Published date (YYYY, YYYY-MM, or YYYY-MM-DD) *",
				language: "Language *",
				lyricHebrew: "Lyric sample (Hebrew) *",
				lyricEnglish: "Lyric sample (English translation)",
				linkLyrics: "Lyrics link",
				linkInfo: "Song info link",
				linkYoutube: "YouTube link",
			},
			placeholders: {
				publishedYear: "YYYY",
			},
			buttons: {
				submit: "Open email draft",
				openEmail: "Open email draft again",
				copyMessage: "Copy full email body",
			},
			sendNotice:
				"This opens a prefilled email to itamarsharifytech@gmail.com using your email account. Review and send it yourself; this site does not send or receive it.",
			draftReady:
				"Your email app should open with a draft. Review and send it to complete your contribution.",
			tooLarge:
				"This message is too large to open reliably as an email draft. Copy the full message below into a new email.",
			fallback: {
				recipient: "To",
				subject: "Subject",
				body: "Full email body",
				copied: "Message body copied. Paste it into a new email and send it.",
				copyFailed:
					"Automatic copying did not work. Select and copy the full message below.",
			},
			errors: {
				required: "Please fill in all required fields.",
				invalidPublishedDate:
					"Enter a date as YYYY, YYYY-MM, or YYYY-MM-DD (1900–2099).",
			},
		},
		helpModal: {
			buttonLabel: "How it works",
			buttonAria: "Open site explanation",
			modalTitle: "How to travel through time",
			description: {
				intro:
					"This site presents Israeli and Palestinian hip-hop alongside historical context from the same periods, without asserting a cause-and-effect connection.",
				columns: {
					left: "Choose a year to see historical notes filed under their start year",
					right: "Songs released in that year appear in a separate column",
				},
				borders:
					"Card borders indicate political leaning — red for left, blue for right, yellow for center, gray for unknown.",
				catalog:
					"The timeline currently covers {{songs}} songs by {{artists}} artists, spanning {{startYear}}–{{endYear}}.",
				emptyCatalog: "No cataloged songs are available yet.",
				submissions:
					"Want to contribute? Use the Submit a Song button to share missing tracks or context.",
			},
			close: "Close",
		},
		timeTravel: {
			play: "Play",
			pause: "Pause",
			previous: "Previous year",
			next: "Next year",
			selectYear: "Select year",
			noConflict: "No recorded conflict for this year.",
			noSongs: "No songs recorded for this year.",
		},
		editSuggestion: {
			buttonTitle: "Suggest edit",
			buttonAria: "Suggest edit for this song",
			iconTitle: "Suggest edit",
		},
		stack: {
			viewAll: "View songs",
			close: "Close",
			songsLabel: "songs",
		},
		filters: {
			toggle: "Filters",
			clearAll: "Clear all",
			leaning: {
				label: "Political leaning",
				left: "Left",
				right: "Right",
				center: "Center",
				unknown: "Unknown",
			},
			decade: {
				label: "Decade",
			},
		},
		nav: {
			bubble: "Stats",
			stats: "Stats",
			timeline: "Timeline",
		},
		languageToggle: "עברית",
		stats: {
			title: "Catalog statistics",
			subtitle: "The archive in numbers",
			description:
				"Explore political themes, release timing, chart performance, and collaborations across the archive.",
			tabsLabel: "Statistics views",
			shortTabs: {
				resolution: "Resolution",
				leaning: "Leanings",
				response: "Response",
				popularity: "Charts",
				collaborations: "Collabs",
			},
			tabs: {
				resolution: "Resolution aspirations",
				leaning: "Releases by leaning",
				response: "Conflict response",
				popularity: "Popularity",
				collaborations: "Collaborations",
			},
			resolutionChartTitle: "Shared-resolution aspirations over time",
			resolutionChartDescription:
				"Each bubble counts songs classified as aspiring to peaceful coexistence or a shared political resolution. Circle area is proportional to the count; solid inner circles mark explicit two-state support. Small dots mark exclusive or anti-compromise songs in the same year and leaning.",
			resolutionPositiveLabel: "peaceful-resolution songs",
			explicitTwoStateLabel: "explicit two-state songs",
			shareLabel: "of classified catalog",
			legendPositive: "peaceful/shared resolution",
			legendExplicit: "explicit two-state",
			legendOpposed: "exclusive/opposed present",
			methodNote:
				"Method: lyrics-linked automated classification with manual review of positive and opposed results; evidence came from {{full}} full lyric texts, {{partial}} partial texts, and {{excerpt}} catalog excerpts. {{unavailable}} recordings had no verified lyrics or excerpt. Interpretive classifications are conservative and linked to sources. Because matches are sparse and lyric coverage is uneven, treat the chart as documented examples over time rather than a representative trend measurement.",
		},
		bubble: {
			title: "Releases by political leaning",
			subtitle: "Songs per year — left vs right",
			description:
				"Releases by year and political leaning. Each song’s classification takes priority over the artist’s. Shaded bands mark conflict periods.",
		},
	},
	he: {
		title: "חרוזים מסוכסכים",
		subtitle: "היפ־הופ ישראלי ופלסטיני לצד הקשר היסטורי",
		passItOn: {
			titleLead: "חרוזים",
			titleEmphasis: "מסוכסכים",
			archive: "ארכיון היפ־הופ אינטראקטיבי",
			cassetteAlt: "קלטת של חרוזים מסוכסכים על רקע קולאז׳ של נוף עירוני",
			subtitle:
				"ציר זמן של היפ־הופ ישראלי ופלסטיני לצד אירועים מרכזיים בסכסוך.",
			explore: "לציר הזמן",
			random: "שיר אקראי",
			artists: "אמנים",
			events: "אירועים היסטוריים",
			years: "שנות יציאה",
			noDateRange: "אין תאריכים זמינים",
			chronologyKicker: "ציר הזמן",
			chronologyTitle: "כל שנה על הקלטת.",
			method:
				"הערות היסטוריות משויכות לשנת ההתחלה ומציגות את טווח התאריכים המלא. הופעה באותה שנה אינה טענה לקשר לשיר.",
			searchNote:
				"החיפוש ומסנני הנטייה והעשור חלים על שירים בלבד; הערות היסטוריות נשארות מוצגות.",
			viewLabel: "הצגה",
			all: "הכל",
			music: "מוזיקה",
			history: "היסטוריה",
			status: "{{songs}} שירים · {{events}} הערות היסטוריות",
			yearNavigation: "מעבר לשנה",
			selectYear: "בחירת שנה",
			filedUnder: "משויך לשנת {{year}} · שנת התחלה",
			eventTitleFallback: "אירוע היסטורי",
			hipHopEffectLabel: "ההשפעה על ההיפ־הופ",
			spectrumLeft: "← שמאל / מחאה",
			spectrumCenter: "מרכז / ביקורת",
			spectrumRight: "ימין / לאומי →",
			noSongsInYear: "אין שירים הרשומים בארכיון לשנה זו.",
			noHistoryInYear: "אין בארכיון הערות היסטוריות שמתחילות בשנה זו.",
			noSongsFound: "לא נמצאו שירים התואמים לחיפוש ולמסננים האלה.",
			noSongMatch:
				"לא נמצאו שירים התואמים לחיפוש ולמסננים. הערות היסטוריות אינן מסוננות.",
			clearSongSearchAndFilters: "ניקוי חיפוש השירים והמסננים",
			noHistoryAvailable: "אין הערות היסטוריות בארכיון.",
			emptyArchive: "אין עדיין שירים או הערות היסטוריות בארכיון.",
			trackOne: "שיר",
			trackMany: "שירים",
			historyOne: "הערה היסטורית",
			historyMany: "הערות היסטוריות",
			credits: "קרדיטים לתמונות ולגופנים",
			eventArtCredit:
				"האיורים המלווים את האירועים נוצרו באמצעות בינה מלאכותית ומציגים פרשנות חזותית למקומות ולחפצים הקשורים לכל אירוע.",
			photoCredit:
				"תצלום רחוב: “Graffiti Eilat street Tel Aviv.jpg” מאת Nizzan Cohen, עבודה מקורית; נחתך ועבר טיפול צבע בעמוד זה ברישיון CC BY 4.0.",
			photoSourceLabel: "מקור התמונה והרישיון",
			photoLicenseLabel: "רישיון CC BY 4.0",
			haifaCredit:
				"תצלום פנורמי של נמל חיפה מאת Equalhuman, בחיתוך מתוך תמונה בנחלת הכלל ברישיון CC0 1.0.",
			haifaSourceLabel: "מקור תצלום חיפה",
			cc0LicenseLabel: "רישיון CC0 1.0",
			ramonCredit:
				"תצלום פנורמי של מכתש רמון מאת Ebfe, שוחרר לנחלת הכלל ברחבי העולם על ידי היוצר.",
			ramonSourceLabel: "מקור ושחרור תצלום מכתש רמון",
			fontCredit:
				"הגופנים Gveret Levin ו־Instrument Serif משמשים ברישיון SIL Open Font License 1.1.",
			fontLicenseLabel: "טקסט מלא של רישיונות הגופנים",
		},
		search: {
			label: "חיפוש שירים",
			placeholder: "חפשו שירים לפי שם, אמן או מילים",
			noResults: "אין שירים שמתאימים לחיפוש.",
			results: "נמצאו {{count}} שירים",
		},
		lyrics: "מילים",
		lyricExcerpt: {
			excerpt: "קטע מהשיר",
			original: "המילים במקור",
			hebrew: "תרגום לעברית",
			english: "תרגום לאנגלית",
		},
		fullLyrics: {
			button: "מילים מלאות",
			title: "מילים מלאות",
			close: "סגירת המילים",
			hebrew: "עברית",
			english: "תרגום לאנגלית",
			missingHebrew: "המילים המלאות בעברית עדיין לא נוספו.",
			missingEnglish: "התרגום המלא לאנגלית עדיין לא נוסף.",
			source: "פתיחת מקור המילים",
		},
		info: "מידע",
		conflict: "סכסוך",
		eventLabel: "אירוע",
		reason: "סיבה",
		wikipedia: "ויקיפדיה",
		youtube: "יוטיוב",
		description: "תיאור",
		effects: "השפעות",
		submitSongButton: "הוסף שיר",
		submitSongForm: {
			modalCloseAria: "סגור את טופס שליחת השיר",
			title: "הוסף שיר",
			editTitle: "הצעת עריכה לשיר",
			fields: {
				songName: "שם השיר *",
				artist: "אמן *",
				publishedDate: "תאריך יציאה (YYYY, YYYY-MM או YYYY-MM-DD) *",
				language: "שפה *",
				lyricHebrew: "קטע מילים (עברית) *",
				lyricEnglish: "קטע מילים (תרגום לאנגלית)",
				linkLyrics: "קישור למילים",
				linkInfo: "קישור למידע על השיר",
				linkYoutube: "קישור ליוטיוב",
			},
			placeholders: {
				publishedYear: "YYYY",
			},
			buttons: {
				submit: "פתיחת טיוטת דוא״ל",
				openEmail: "פתיחת טיוטת הדוא״ל שוב",
				copyMessage: "העתקת גוף הדוא״ל המלא",
			},
			sendNotice:
				"תיפתח טיוטת דוא״ל אל itamarsharifytech@gmail.com דרך חשבון הדוא״ל שלכם. בדקו ושלחו אותה בעצמכם; האתר לא שולח או מקבל את ההודעה.",
			draftReady:
				"טיוטת דוא״ל אמורה להיפתח. בדקו אותה ושלחו כדי להשלים את ההצעה.",
			tooLarge:
				"ההודעה ארוכה מדי לפתיחה אמינה כטיוטת דוא״ל. העתיקו את כל ההודעה למטה לדוא״ל חדש.",
			fallback: {
				recipient: "אל",
				subject: "נושא",
				body: "גוף הדוא״ל המלא",
				copied: "גוף ההודעה הועתק. הדביקו אותו בדוא״ל חדש ושלחו.",
				copyFailed: "ההעתקה האוטומטית נכשלה. סמנו והעתיקו את כל ההודעה למטה.",
			},
			errors: {
				required: "אנא מלא את כל השדות החיוניים.",
				invalidPublishedDate:
					"יש להזין תאריך בפורמט YYYY, YYYY-MM או YYYY-MM-DD (1900–2099).",
			},
		},
		helpModal: {
			buttonLabel: "איך זה עובד",
			buttonAria: "פתח הסבר על האתר",
			modalTitle: "איך לטייל בזמן",
			description: {
				intro:
					"האתר מציג היפ־הופ ישראלי ופלסטיני לצד הקשר היסטורי מאותה תקופה, בלי לטעון לקשר של סיבה ותוצאה.",
				columns: {
					left: "בחרו שנה כדי לראות הערות היסטוריות המשויכות לשנת ההתחלה",
					right: "שירים שיצאו באותה שנה מופיעים בעמודה נפרדת",
				},
				borders:
					"מסגרת הכרטיס מציינת נטייה פוליטית — אדום לשמאל, כחול לימין, צהוב למרכז, אפור ללא ידוע.",
				catalog:
					"ציר הזמן כולל כעת {{songs}} שירים של {{artists}} אמנים, ומשתרע על פני השנים {{startYear}}–{{endYear}}.",
				emptyCatalog: "עדיין אין שירים בקטלוג.",
				submissions:
					"רוצים להוסיף? לחצו על כפתור הוסף שיר ושלחו שיר או מידע שחסר.",
			},
			close: "סגור",
		},
		timeTravel: {
			play: "הפעל",
			pause: "השהה",
			previous: "שנה קודמת",
			next: "שנה הבאה",
			selectYear: "בחרו שנה",
			noConflict: "אין סכסוך מתועד לשנה זו.",
			noSongs: "אין שירים מתועדים לשנה זו.",
		},
		editSuggestion: {
			buttonTitle: "הצע עריכה",
			buttonAria: "הצע עריכה לשיר זה",
			iconTitle: "הצע עריכה",
		},
		stack: {
			viewAll: "הצג שירים",
			close: "סגור",
			songsLabel: "שירים",
		},
		filters: {
			toggle: "סינון",
			clearAll: "נקה הכל",
			leaning: {
				label: "נטייה פוליטית",
				left: "שמאל",
				right: "ימין",
				center: "מרכז",
				unknown: "לא ידוע",
			},
			decade: {
				label: "עשור",
			},
		},
		nav: {
			bubble: "סטטיסטיקה",
			stats: "סטטיסטיקה",
			timeline: "ציר זמן",
		},
		languageToggle: "English",
		stats: {
			title: "קצת מספרים",
			subtitle: "הארכיון במספרים",
			description:
				"נושאים פוליטיים, זמני יציאה, הישגים במצעדים ושיתופי פעולה מתוך הארכיון.",
			tabsLabel: "תצוגות סטטיסטיקה",
			shortTabs: {
				resolution: "פתרון",
				leaning: "נטיות",
				response: "תגובה",
				popularity: "מצעדים",
				collaborations: "שיתופים",
			},
			tabs: {
				resolution: "כמיהה לפתרון",
				leaning: "שירים לפי נטייה",
				response: "תגובה לסכסוך",
				popularity: "פופולריות",
				collaborations: "שיתופי פעולה",
			},
			resolutionChartTitle: "כמיהה לפתרון משותף לאורך זמן",
			resolutionChartDescription:
				"כל בועה סופרת שירים שסווגו כמבטאים כמיהה לדו־קיום שלום או לפתרון מדיני משותף. שטח העיגול יחסי לכמות; עיגול פנימי מלא מסמן תמיכה מפורשת בשתי מדינות. נקודות קטנות מסמנות שירים בלעדיים או מתנגדי פשרה באותה שנה ונטייה.",
			resolutionPositiveLabel: "שירי פתרון שליו",
			explicitTwoStateLabel: "שירי שתי מדינות מפורשים",
			shareLabel: "מהקטלוג המסווג",
			legendPositive: "פתרון שליו/משותף",
			legendExplicit: "שתי מדינות במפורש",
			legendOpposed: "קיים שיר בלעדי/מתנגד",
			methodNote:
				"שיטה: סיווג אוטומטי של מילים המקושרות לשירים, עם בדיקה ידנית של תוצאות חיוביות ומתנגדות; המקורות כללו {{full}} מילים מלאות, {{partial}} מילים חלקיות ו־{{excerpt}} קטעים מהקטלוג. עבור {{unavailable}} הקלטות לא אומתו מילים או קטעים. הסיווגים הפרשניים שמרניים ומקושרים למקורות. מכיוון שההתאמות מעטות וכיסוי המילים אינו אחיד, יש לראות בתרשים דוגמאות מתועדות לאורך זמן ולא מדד מייצג למגמה.",
		},
		bubble: {
			title: "שירים לפי נטייה פוליטית",
			subtitle: "שירים לפי שנה — שמאל מול ימין",
			description:
				"שירים לפי שנת יציאה ונטייה פוליטית. סיווג השיר מקבל עדיפות על פני סיווג האמן. האזורים המוצללים מציינים תקופות של עימות.",
		},
	},
};

export type SubmitSongFormTranslations =
	(typeof translations)["en"]["submitSongForm"];
export type HelpModalTranslations = (typeof translations)["en"]["helpModal"];
export type FiltersTranslations = (typeof translations)["en"]["filters"];
