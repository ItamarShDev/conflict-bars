import type { Metadata, Viewport } from "next";
import {
	Barlow_Condensed,
	Frank_Ruhl_Libre,
	Geist,
	Geist_Mono,
	Heebo,
	Libre_Franklin,
} from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import { translations } from "@/components/timeline/translations";

const barlow = Barlow_Condensed({
	variable: "--font-barlow",
	weight: "900",
	subsets: ["latin"],
});

const heebo = Heebo({
	variable: "--font-heebo",
	subsets: ["hebrew"],
});

const geistSans = Geist({
	variable: "--font-geist-sans",
	subsets: ["latin"],
});

const geistMono = Geist_Mono({
	variable: "--font-geist-mono",
	subsets: ["latin"],
});

const frankRuhl = Frank_Ruhl_Libre({
	variable: "--font-frank-ruhl",
	subsets: ["hebrew", "latin"],
});

const libreFranklin = Libre_Franklin({
	variable: "--font-libre-franklin",
	subsets: ["latin"],
});

export const metadata: Metadata = {
	metadataBase: new URL("https://www.conflictbars.org"),
	title: translations.he.title,
	description:
		"ציר זמן אינטראקטיבי לחקר אמני היפ־הופ ישראליים ואירועים מרכזיים לאורך השנים",
	icons: {
		icon: "/favicon.svg",
	},
	openGraph: {
		type: "website",
		siteName: translations.he.title,
		title: translations.he.title,
		description:
			"ציר זמן אינטראקטיבי לחקר אמני היפ־הופ ישראליים ואירועים מרכזיים לאורך השנים",
		locale: "he_IL",
	},
};

export const viewport: Viewport = {
	width: "device-width",
	initialScale: 1,
	viewportFit: "cover",
};

export default function RootLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<html
			lang="he"
			dir="rtl"
			data-theme="boombox"
			data-scroll-behavior="smooth"
			className={frankRuhl.variable}
			suppressHydrationWarning
		>
			<body
				className={`${barlow.variable} ${heebo.variable} ${geistSans.variable} ${geistMono.variable} ${libreFranklin.variable} antialiased bg-(--color-background) text-(--color-foreground)`}
			>
				{children}
				<Analytics />
			</body>
		</html>
	);
}
