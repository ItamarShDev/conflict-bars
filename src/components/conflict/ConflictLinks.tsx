export function ConflictLinks({
	wikipediaUrl,
	wikipediaLabel,
	sources,
	lang,
}: {
	wikipediaUrl?: string;
	wikipediaLabel: string;
	sources?: { url: string; en: string; he: string }[];
	lang: "en" | "he";
}) {
	const links =
		sources?.map((source) => ({
			url: source.url,
			label: source[lang],
		})) ?? [];
	if (wikipediaUrl) links.unshift({ url: wikipediaUrl, label: wikipediaLabel });
	if (links.length === 0) return null;

	return (
		<div className="mt-1 flex flex-wrap gap-2 text-xs">
			{links.map(({ url, label }) => (
				<a
					key={url}
					href={url}
					target="_blank"
					rel="noreferrer"
					className="border-2 border-(--color-control-border) bg-(--color-control-background) px-3 py-1 font-black text-(--color-accent) transition hover:border-(--color-accent) hover:bg-(--color-accent) hover:text-[#161613]"
				>
					{label}
				</a>
			))}
		</div>
	);
}
