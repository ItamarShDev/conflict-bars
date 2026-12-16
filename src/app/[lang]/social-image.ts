import { translations } from "@/components/timeline/translations";

export function socialImage(lang: "en" | "he") {
	return {
		url:
			lang === "he"
				? "/pass-it-on/cover-he.png?v=2"
				: "/pass-it-on/cover-en.png",
		width: 1200,
		height: 630,
		type: "image/png",
		alt: translations[lang].passItOn.cassetteAlt,
	};
}
