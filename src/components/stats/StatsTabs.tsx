"use client";

import {
	type MouseEvent,
	type ReactNode,
	useEffect,
	useLayoutEffect,
	useRef,
	useState,
} from "react";
import type { HelpModalStats } from "@/components/timeline/HelpModal";
import { TimelineHeader } from "@/components/timeline/TimelineHeader";
import { translations } from "@/components/timeline/translations";
import { type StatsTab, statsHref, statsTabs } from "./stats-routes";

interface StatsTabsProps {
	lang: "en" | "he";
	initialTab: StatsTab;
	stats: HelpModalStats;
	panels: Record<StatsTab, ReactNode>;
}

function jumpTo(tab: StatsTab, nav: HTMLElement) {
	const section = document.getElementById(`stats-${tab}`);
	if (!section) return;
	window.scrollTo({
		top:
			window.scrollY + section.getBoundingClientRect().top - nav.offsetHeight,
		behavior: "instant",
	});
}

export function StatsTabs({ lang, initialTab, stats, panels }: StatsTabsProps) {
	const t = translations[lang];
	const [active, setActive] = useState(initialTab);
	const navRef = useRef<HTMLElement>(null);

	useLayoutEffect(() => {
		const nav = navRef.current;
		if (!nav) return;
		const sections = statsTabs.map((tab) => ({
			tab,
			element: document.getElementById(`stats-${tab}`),
		}));

		function currentTab() {
			const path = location.pathname.replace(/^\/he\//, "/");
			return statsTabs.find((tab) => statsHref(lang, tab) === path);
		}
		function followLocation() {
			const tab = currentTab();
			if (!tab || !nav) return;
			setActive(tab);
			jumpTo(tab, nav);
		}

		// Keep the overview visible on first entry. Other routes open at their chart.
		if (currentTab() !== "resolution") followLocation();
		function followScroll() {
			const current = currentTab();
			if (!current || !nav) return;
			const line = Math.max(window.innerHeight * 0.35, nav.offsetHeight + 1);
			const section = sections.findLast(
				({ element }) => element && element.getBoundingClientRect().top <= line,
			);
			const tab = section?.tab ?? "resolution";
			const href = statsHref(lang, tab);
			if (current === tab) return;
			setActive(tab);
			window.history.replaceState(null, "", href + location.search);
		}
		window.addEventListener("scroll", followScroll, { passive: true });
		window.addEventListener("resize", followScroll);
		window.addEventListener("popstate", followLocation);
		return () => {
			window.removeEventListener("scroll", followScroll);
			window.removeEventListener("resize", followScroll);
			window.removeEventListener("popstate", followLocation);
		};
	}, [lang]);

	useEffect(() => {
		document.title = `${active === "resolution" ? t.stats.title : t.stats.tabs[active]} - ${t.title}`;
	}, [active, t]);

	function navigate(event: MouseEvent<HTMLAnchorElement>, tab: StatsTab) {
		if (
			event.button !== 0 ||
			event.metaKey ||
			event.ctrlKey ||
			event.shiftKey ||
			event.altKey ||
			!navRef.current
		)
			return;
		event.preventDefault();
		if (tab !== active) {
			window.history.pushState(
				null,
				"",
				statsHref(lang, tab) + location.search,
			);
			setActive(tab);
		}
		jumpTo(tab, navRef.current);
	}

	return (
		<div
			lang={lang}
			dir={lang === "he" ? "rtl" : "ltr"}
			className="relative min-h-screen pass-it-on pass-it-on-chart-page"
		>
			<TimelineHeader
				title={t.stats.title}
				subtitle={t.stats.subtitle}
				helpModal={t.helpModal}
				stats={stats}
				lang={lang}
				compact
				nav={{ href: lang === "he" ? "/" : "/en", label: t.nav.timeline }}
				languageToggle={{
					href: statsHref(lang === "he" ? "en" : "he", active),
					label: t.languageToggle,
				}}
			/>
			<header className="pass-it-on-chart-intro">
				<p className="archive-kicker mb-3">{t.stats.subtitle}</p>
				<h1 className="pass-it-on-chart-title">{t.stats.title}</h1>
				<p className="stats-description">{t.stats.description}</p>
			</header>
			<nav ref={navRef} className="stats-tabs" aria-label={t.stats.tabsLabel}>
				{statsTabs.map((tab) => (
					<a
						key={tab}
						href={statsHref(lang, tab)}
						onClick={(event) => navigate(event, tab)}
						aria-controls={`stats-${tab}`}
						aria-current={active === tab ? "location" : undefined}
						className={active === tab ? "active" : undefined}
					>
						<span>{t.stats.tabs[tab]}</span>
						<span>{t.stats.shortTabs[tab]}</span>
					</a>
				))}
			</nav>
			<div className="pass-it-on-chart-content">
				{statsTabs.map((tab) => (
					<div
						key={tab}
						id={`stats-${tab}`}
						className="stats-section"
						data-active={tab === active}
					>
						{panels[tab]}
					</div>
				))}
			</div>
		</div>
	);
}
