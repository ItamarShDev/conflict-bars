import { mkdir, readFile, writeFile } from "node:fs/promises";

// Bundle the exact server draft without a dependency or network requirement.
// Keep this generated file out of git; attach it directly for offline review.
const read = (name) => readFile(new URL(name, import.meta.url), "utf8");
const [html, css, model, songs, app] = await Promise.all([
	read("index.html"),
	read("style.css"),
	read("model.mjs"),
	read("songs.mjs"),
	read("app.mjs"),
]);
const script = [model, songs, app]
	.map((source) =>
		source.replace(/^import .*?;\r?\n/gm, "").replace(/^export /gm, ""),
	)
	.join("\n")
	.replace(/<\/script/gi, "<\\/script");
const styles = css
	.replace(/^@import .*?;\r?\n/gm, "")
	.replace(/<\/style/gi, "<\\/style");
const bundled = html
	.replace(
		'<link rel="stylesheet" href="./style.css" />',
		() => `<style>\n${styles}\n</style>`,
	)
	.replace(
		'<script type="module" src="./app.mjs"></script>',
		() => `<script type="module">\n${script}\n</script>`,
	)
	.replace(
		'href="./" aria-label="Conflict Bars home"',
		'href="#top" aria-label="Conflict Bars home"',
	);
const cache = new URL(".cache/", import.meta.url);
await mkdir(cache, { recursive: true });
const output = new URL("song-stance-standalone.html", cache);
await writeFile(output, bundled);
console.log(`Portable draft written to ${output.pathname}`);
