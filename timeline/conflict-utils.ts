import type { EventsTimeline } from "./types";

type ConflictDetails = NonNullable<EventsTimeline["conflict"]>;

export interface ConflictEntry extends ConflictDetails {
	id: string;
	startDate: Date;
	endDate: Date | null;
	year: number;
	timestamp: string;
	song: {
		name: string;
		artist: string;
		published_date: string;
		language: string;
	};
	leaning: "center";
	conflict: ConflictDetails;
}

export function parseConflictsForTimeline(
	conflicts: EventsTimeline[],
): ConflictEntry[] {
	return conflicts.flatMap((c, index) => {
		const startDate = new Date(c.time.start);
		const endDate = c.time.end ? new Date(c.time.end) : null;
		// Ignore malformed legacy records rather than crash the whole archive.
		if (
			!Number.isFinite(startDate.getTime()) ||
			(endDate && (!Number.isFinite(endDate.getTime()) || endDate < startDate))
		)
			return [];
		const year = startDate.getFullYear();

		if (!c.conflict) {
			throw new Error(`Conflict ${index} is missing conflict data`);
		}

		return [
			{
				...c.conflict,
				id: `conflict-${index}`,
				startDate,
				endDate,
				year,
				timestamp: c.time.end
					? `${startDate.toLocaleDateString()} - ${endDate?.toLocaleDateString()}`
					: startDate.toLocaleDateString(),
				song: {
					name: "",
					artist: "",
					published_date: c.time.start,
					language: "",
				},
				leaning: "center" as const,
				conflict: c.conflict,
			},
		];
	});
}

export function detectOverlappingConflicts(
	conflicts: ConflictEntry[],
): ConflictEntry[] {
	return [...conflicts].sort(
		(a, b) => a.startDate.getTime() - b.startDate.getTime(),
	);
}
