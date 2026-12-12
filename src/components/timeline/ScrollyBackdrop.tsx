"use client";

import { type RefObject, useEffect, useRef, useState } from "react";

interface EraLayer {
	src: string;
	tint: string;
	darkTint: string;
	illustrated?: boolean;
}

const BACKDROP_LAYERS: EraLayer[] = [
	{
		src: "/pass-it-on/tel-aviv-graffiti.jpg",
		tint: "linear-gradient(180deg, rgba(20, 15, 12, 0.56) 0%, rgba(44, 18, 16, 0.48) 52%, rgba(16, 13, 11, 0.84) 100%)",
		darkTint:
			"linear-gradient(180deg, rgba(20, 15, 12, 0.62) 0%, rgba(40, 16, 15, 0.54) 52%, rgba(14, 11, 9, 0.88) 100%)",
	},
	{
		src: "/pass-it-on/haifa-harbour.jpg",
		tint: "linear-gradient(180deg, rgba(14, 21, 28, 0.58) 0%, rgba(18, 34, 46, 0.48) 52%, rgba(14, 16, 20, 0.84) 100%)",
		darkTint:
			"linear-gradient(180deg, rgba(12, 18, 25, 0.64) 0%, rgba(16, 30, 42, 0.54) 52%, rgba(12, 14, 18, 0.88) 100%)",
	},
	{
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

type BackdropProps = {
	selectedYear: number | null;
	yearsRef?: RefObject<HTMLDivElement | null>;
};

function useBackdropLayers({ selectedYear, yearsRef }: BackdropProps) {
	const era = BACKDROP_LAYERS[getLayerIndexForYear(selectedYear)];
	const [layers, setLayers] = useState([era]);

	useEffect(() => {
		const years = yearsRef?.current;
		if (!years || selectedYear === null) return;
		const cards = Array.from(
			years.querySelectorAll<HTMLDetailsElement>(
				`[data-year="${selectedYear}"] [data-event-image]`,
			),
		);
		let loadTimer: number | undefined;
		let requested: string | undefined;

		// Keep the last loaded image in place while the next one loads and fades in.
		function show(card?: HTMLDetailsElement) {
			const src = card?.dataset.eventImage ?? era.src;
			if (src === requested) return;
			requested = src;
			window.clearTimeout(loadTimer);
			function display(layer: EraLayer) {
				if (requested !== src) return;
				setLayers((previous) => {
					const current = previous[previous.length - 1];
					return current.src === layer.src ? previous : [current, layer];
				});
			}
			// Skip events that pass through the viewport during a fast fling.
			loadTimer = window.setTimeout(() => {
				const image = new Image();
				image.onload = () =>
					display(card ? { ...era, src, illustrated: true } : era);
				image.onerror = () => display(era);
				image.src = src;
			}, 140);
		}

		function followScroll() {
			if (cards.length < 2) {
				show(cards[0]);
				return;
			}
			// In a multi-event year, advance as each card reaches the reading line.
			const line = window.innerHeight * 0.45;
			const active = cards.findLast(
				(card) => card.getBoundingClientRect().top <= line,
			);
			show(active ?? cards[0]);
		}

		function followInteraction(event: Event) {
			if (!(event.target instanceof Element)) return;
			const card =
				event.target.closest<HTMLDetailsElement>("[data-event-image]");
			if (card && (event.type === "focusin" || card.open)) show(card);
		}

		followScroll();
		window.addEventListener("scroll", followScroll, { passive: true });
		window.addEventListener("resize", followScroll);
		years.addEventListener("focusin", followInteraction);
		years.addEventListener("toggle", followInteraction, true);
		return () => {
			requested = undefined;
			window.clearTimeout(loadTimer);
			window.removeEventListener("scroll", followScroll);
			window.removeEventListener("resize", followScroll);
			years.removeEventListener("focusin", followInteraction);
			years.removeEventListener("toggle", followInteraction, true);
		};
	}, [era, selectedYear, yearsRef]);

	return layers;
}

export function ScrollyBackdrop(props: BackdropProps) {
	const vinylRef = useRef<HTMLDivElement | null>(null);
	const layers = useBackdropLayers(props);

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
			{layers.map((layer, index) => (
				<div
					key={layer.src}
					className="pass-it-on-scrolly-backdrop-layer"
					data-illustrated={layer.illustrated}
					data-active={index === layers.length - 1}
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
