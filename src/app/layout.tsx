import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { Toolbar } from "@/components/Toolbar";
import "./globals.css";

const font = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  fallback: ["sans-serif"],
});

export const metadata: Metadata = { title: "Alex Sanna" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${font.className} antialiased`}>
        <Toolbar />
        <main>{children}</main>
      </body>
    </html>
  );
}