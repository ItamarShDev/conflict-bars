"use client";

import { useEffect, useRef } from "react";

interface EraLayer {
	id: string;
	src: string;
	tint: string;
	darkTint: string;
}

const BACKDROP_LAYERS: EraLayer[] = [
	{
		id: "tel-aviv",
		src: "/pass-it-on/tel-aviv-graffiti.jpg",
		tint: "linear-gradient(180deg, rgba(20, 15, 12, 0.56) 0%, rgba(44, 18, 16, 0.48) 52%, rgba(16, 13, 11, 0.84) 100%)",
		darkTint:
			"linear-gradient(180deg, rgba(20, 15, 12, 0.62) 0%, rgba(40, 16, 15, 0.54) 52%, rgba(14, 11, 9, 0.88) 100%)",
	},
	{
		id: "haifa",
		src: "/pass-it-on/haifa-harbour.jpg",
		tint: "linear-gradient(180deg, rgba(14, 21, 28, 0.58) 0%, rgba(18, 34, 46, 0.48) 52%, rgba(14, 16, 20, 0.84) 100%)",
		darkTint:
			"linear-gradient(180deg, rgba(12, 18, 25, 0.64) 0%, rgba(16, 30, 42, 0.54) 52%, rgba(12, 14, 18, 0.88) 100%)",
	},
	{
		id: "ramon",
		src: "/pass-it-on/ramon-crater.jpg",
		tint: "linear-gradient(180deg, rgba(26, 18, 12, 0.58) 0%, rgba(48, 28, 16, 0.48) 52%, rgba(16, 13, 11, 0.84) 100%)",
		darkTint:
			"linear-gradient(180deg, rgba(24, 16, 11, 0.64) 0%, rgba(44, 24, 14, 0.54) 52%, rgba(14, 11, 9, 0.88) 100%)",
	},
];

function getLayerIndexForYear(year: number | null): number {
	if (year === null) return 0;
	if (year < 2005) return 0;
	if (year < 2014) return 1;
	if (year < 2021) return 2;
	return 0;
}

export function ScrollyBackdrop({
	selectedYear,
}: {
	selectedYear: number | null;
}) {
	const vinylRef = useRef<HTMLDivElement | null>(null);
	const activeIndex = getLayerIndexForYear(selectedYear);

	useEffect(() => {
		const vinyl = vinylRef.current;
		if (!vinyl) return;

		const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
		let rafId = 0;

		const updateRotation = () => {
			rafId = 0;
			if (reducedMotion.matches) {
				vinyl.style.removeProperty("--record-angle");
				return;
			}
			// Six degrees per 1,000px keeps the label legible during fast scrolls.
			const angle = Math.max(0, window.scrollY) * 0.006;
			vinyl.style.setProperty("--record-angle", `${angle}deg`);
		};

		const onScroll = () => {
			if (!rafId) {
				rafId = window.requestAnimationFrame(updateRotation);
			}
		};

		updateRotation();
		window.addEventListener("scroll", onScroll, { passive: true });
		reducedMotion.addEventListener("change", onScroll);
		return () => {
			window.removeEventListener("scroll", onScroll);
			reducedMotion.removeEventListener("change", onScroll);
			if (rafId) window.cancelAnimationFrame(rafId);
		};
	}, []);

	return (
		<div className="pass-it-on-scrolly-backdrop" aria-hidden="true">
			{BACKDROP_LAYERS.map((layer, index) => (
				<div
					key={layer.id}
					className="pass-it-on-scrolly-backdrop-layer"
					data-active={index === activeIndex}
				>
					<div
						className="pass-it-on-scrolly-backdrop-photo"
						style={{ backgroundImage: `url(${layer.src})` }}
					/>
					<div
						className="pass-it-on-scrolly-backdrop-wash pass-it-on-scrolly-backdrop-wash-light"
						style={{ background: layer.tint }}
					/>
					<div
						className="pass-it-on-scrolly-backdrop-wash pass-it-on-scrolly-backdrop-wash-dark"
						style={{ background: layer.darkTint }}
					/>
				</div>
			))}
			<div className="pass-it-on-scrolly-backdrop-ambient" />
			<div ref={vinylRef} className="archive-vinyl" />
			<div className="pass-it-on-scrolly-backdrop-grain" />
		</div>
	);
}
