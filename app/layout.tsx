import type { Metadata } from "next";
import { Inter, Bowlby_One } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const bowlby = Bowlby_One({
  variable: "--font-bowlby",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = {
  title: "XCast Mini World Cup 2026",
  description:
    "1 day. 8 country-themed teams. Captained by Kerala's biggest football creators. Kochi, India.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${bowlby.variable} antialiased`}
    >
      <body>{children}</body>
    </html>
  );
}
