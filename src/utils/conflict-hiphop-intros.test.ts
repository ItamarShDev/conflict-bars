import { describe, expect, it } from "vitest";
import { getConflictHipHopIntro } from "@/utils/conflict-hiphop-intros";

describe("getConflictHipHopIntro", () => {
	it("returns bilingual hip-hop impact intros for matched major conflicts", () => {
		const secondIntifada = {
			title: "Second Intifada",
			title_he: "האינתיפאדה השנייה",
			reason: "Uprising",
			description: "Conflict",
			effects: "Protests",
			wikipedia_url: "https://en.wikipedia.org/wiki/Second_Intifada",
		};

		const en = getConflictHipHopIntro(secondIntifada, "en");
		const he = getConflictHipHopIntro(secondIntifada, "he");

		expect(en).toContain("Second Intifada");
		expect(en).toContain("DAM");
		expect(he).toContain("האינתיפאדה");
	});

	it("matches October 7 / Swords of Iron by title", () => {
		const swordsOfIron = {
			title: "Swords of Iron",
			title_he: "מלחמת חרבות ברזל",
			reason: "War",
			description: "Conflict",
			effects: "Impact",
			wikipedia_url: "https://en.wikipedia.org/wiki/Gaza_war",
		};

		expect(getConflictHipHopIntro(swordsOfIron, "en")).toContain("October 7");
		expect(getConflictHipHopIntro(swordsOfIron, "he")).toContain("באוקטובר");
	});

	it("returns null for unmatched minor or unrelated events", () => {
		const unknownEvent = {
			title: "Unrelated Local Event",
			title_he: "אירוע מקומי אחר",
			reason: "",
			description: "",
			effects: "",
			wikipedia_url: "",
		};

		expect(getConflictHipHopIntro(unknownEvent, "en")).toBeNull();
		expect(getConflictHipHopIntro(unknownEvent, "he")).toBeNull();
	});

	it("gives the October 2000 protests their own music context", () => {
		const protests = {
			title: "October 2000 Protests in Israel",
			reason: "Protests",
		};
		expect(getConflictHipHopIntro(protests, "en")).toContain(
			"Innocent Criminals",
		);
	});

	it.each([
		"2006 Gaza Escalation (Operation Summer Rains)",
		"July 2023 Israeli Operation in Jenin",
		"Israel–Hezbollah Fighting (2023–24)",
	])("does not borrow music context from another event for %s", (title) => {
		expect(getConflictHipHopIntro({ title, reason: "" }, "en")).toBeNull();
	});
});
