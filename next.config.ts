import type { NextConfig } from "next";

const nextConfig: NextConfig = {
	agentRules: false,
	env: {
		LIGHTNINGCSS_WASM: "1",
	},
	async redirects() {
		return [
			{
				source: "/he",
				destination: "/",
				permanent: true,
			},
			{
				source: "/bubble",
				destination: "/stats/leaning",
				permanent: true,
			},
		];
	},
	async rewrites() {
		return [
			// Keep previously shared metadata image URLs working.
			{
				source: "/:lang(he|en)/:image(opengraph-image|twitter-image)",
				destination: "/pass-it-on/cover-:lang.png",
			},
			{
				source: "/",
				destination: "/he",
			},
			{
				source: "/stats",
				destination: "/he/stats",
			},
			{
				source: "/stats/:tab",
				destination: "/he/stats/:tab",
			},
		];
	},
};

export default nextConfig;
