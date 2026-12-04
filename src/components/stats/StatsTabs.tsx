import Link from "next/link";
import { translations } from "@/components/timeline/translations";
import { type StatsTab, statsHref, statsTabs } from "./stats-routes";

interface StatsTabsProps {
	lang: "en" | "he";
	active: StatsTab;
}

export function StatsTabs({ lang, active }: StatsTabsProps) {
	const t = translations[lang].stats;
	return (
		<nav className="stats-tabs" aria-label={t.tabsLabel}>
			{statsTabs.map((tab) => (
				<Link
					key={tab}
					href={statsHref(lang, tab)}
					aria-current={active === tab ? "page" : undefined}
					className={active === tab ? "active" : undefined}
				>
					{t.tabs[tab]}
				</Link>
			))}
		</nav>
	);
}
