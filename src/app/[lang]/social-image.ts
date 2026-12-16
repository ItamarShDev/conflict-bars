import { translations } from "@/components/timeline/translations";

export function socialImage(lang: "en" | "he") {
	return {
		url: `/pass-it-on/cover-${lang}.png`,
		width: 1200,
		height: 630,
		type: "image/png",
		alt: translations[lang].passItOn.cassetteAlt,
	};
}
