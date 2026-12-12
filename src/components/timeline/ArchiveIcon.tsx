const paths = {
	timeline: "M2 12h5m4 0h11 M7 12a2 2 0 1 1 4 0 2 2 0 0 1-4 0 M9 4v6m8 2v7",
	stats: "M4 20V10m8 10V4m8 16v-7",
	globe:
		"M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2 12h20M12 2c-6 5-6 15 0 20 6-5 6-15 0-20Z",
	add: "M12 5v14M5 12h14",
	down: "M12 3v17m-7-7 7 7 7-7",
	shuffle:
		"M3 6h2c5 0 8 12 13 12h3m-3-3 3 3-3 3M3 18h2q2 0 4-3m6-6q2-3 4-3h2m-3-3 3 3-3 3",
	record:
		"M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0M5.5 12A6.5 6.5 0 0 1 12 5.5M18.5 12a6.5 6.5 0 0 1-6.5 6.5",
	mic: "M8 6a4 4 0 0 1 8 0v5a4 4 0 0 1-8 0ZM5 10v1a7 7 0 0 0 14 0v-1m-7 8v4m-4 0h8",
	history: "M3 5v5h5 M3 10a9 9 0 1 1 1 7M12 7v6l3 2",
	calendar:
		"M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2ZM7 3v4m10-4v4M3 10h18M7 14h1m3 0h1m3 0h1m-9 3h1m3 0h1",
};

export function ArchiveIcon({ name }: { name: keyof typeof paths | "wave" }) {
	return (
		<svg
			aria-hidden="true"
			viewBox="0 0 24 24"
			width="20"
			height="20"
			fill="none"
			stroke="currentColor"
			strokeWidth={name === "wave" || name === "stats" ? 2.8 : 1.7}
			strokeLinecap="round"
			strokeLinejoin="round"
		>
			{name === "wave" ? (
				[4, 12, 20, 10, 16, 6].map((height, index) => (
					<path
						key={height}
						d={`M${2 + index * 4} ${12 - height / 2}v${height}`}
					/>
				))
			) : (
				<path d={paths[name]} />
			)}
		</svg>
	);
}
