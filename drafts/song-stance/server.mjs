import { readFile } from "node:fs/promises";
import { createServer } from "node:http";

const port = Number(process.env.PORT || 4173);
const allowed = new Map([
	["/", ["index.html", "text/html; charset=utf-8"]],
	["/index.html", ["index.html", "text/html; charset=utf-8"]],
	["/style.css", ["style.css", "text/css; charset=utf-8"]],
	["/app.mjs", ["app.mjs", "text/javascript; charset=utf-8"]],
	["/model.mjs", ["model.mjs", "text/javascript; charset=utf-8"]],
	["/songs.mjs", ["songs.mjs", "text/javascript; charset=utf-8"]],
]);

createServer(async (request, response) => {
	const entry = allowed.get(
		new URL(request.url || "/", "http://localhost").pathname,
	);
	if (!entry || !["GET", "HEAD"].includes(request.method || "")) {
		response.writeHead(404).end("Not found");
		return;
	}
	try {
		const content = await readFile(new URL(entry[0], import.meta.url));
		response.writeHead(200, {
			"Content-Type": entry[1],
			"Cache-Control": "no-store",
			"X-Content-Type-Options": "nosniff",
			"X-Robots-Tag": "noindex, nofollow",
		});
		response.end(request.method === "HEAD" ? undefined : content);
	} catch {
		response.writeHead(500).end("Could not read draft asset");
	}
}).listen(port, "0.0.0.0", () =>
	console.log(`Song stance draft listening on port ${port}`),
);
