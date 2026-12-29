import type { Metadata } from "next";
import { Nunito } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const font = Nunito({ subsets: ["latin"] });

export const metadata: Metadata = { title: "Alex Sanna" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
	return (
		<html lang="en">
			<body className={`${font.className} antialiased`}>
				<header className="mx-auto flex max-w-xl items-center justify-between px-4 py-8">
					<Link href="/" className="text-2xl font-bold">Alex Sanna</Link>
					<nav className="flex flex-wrap justify-end gap-2 text-sm">
						<Link href="/engineering" className="rounded-full bg-sage px-4 py-1">During the Week</Link>
						<Link href="/weekends" className="rounded-full bg-blush px-4 py-1">In My Free Time</Link>
						<Link href="/photos" className="rounded-full bg-white px-4 py-1">Photos</Link>
					</nav>
				</header>
				<main className="mx-auto max-w-xl px-4 pb-16">{children}</main>
			</body>
		</html>
	);
}