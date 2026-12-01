export function filterSongs(
	songs,
	{ query = "", scene = "all", stance = "all" },
) {
	const needle = query.normalize("NFC").trim().toLocaleLowerCase();
	return songs.filter((song) => {
		const searchable = [
			song.title.en,
			song.title.he,
			song.artist,
			song.year,
			...Object.values(song.theme),
		]
			.join(" ")
			.normalize("NFC")
			.toLocaleLowerCase();
		return (
			(!needle || searchable.includes(needle)) &&
			(scene === "all" || song.scene === scene) &&
			(stance === "all" || song.stance === stance)
		);
	});
}
