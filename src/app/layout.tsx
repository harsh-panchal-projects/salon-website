import type { Metadata } from "next";
import { Lato, Libre_Baskerville } from "next/font/google";
import "./globals.css";

const body = Lato({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});
const display = Libre_Baskerville({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "The Look Circle — Better days. Better business.",
  description:
    "A connected experience for beauty businesses and their customers. Explore The Look Circle, thoughtfully taking shape in India.",
  robots: { index: false, follow: false },
  icons: { icon: "/tlc/app-icon.png", apple: "/tlc/app-icon.png" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${body.variable} ${display.variable}`}>
      <body>{children}</body>
    </html>
  );
}
