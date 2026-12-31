import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Toolbar } from "@/components/Toolbar";
import "./globals.css";

const font = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  fallback: ["sans-serif"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://ajsanna.github.io"),
  title: "Alex Sanna",
  description: "iOS engineer, weekend driver, espresso maker and hiker.",
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${font.className} antialiased`}>
        <Toolbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}