import type { Metadata } from "next";
import { Figtree } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

// Interface and headings: open-source alternative to the Avenir Next
// direction approved in the design spec.
const sans = Figtree({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

// Qasira: reserved exclusively for the Likhawat brand name.
const qasira = localFont({
  src: "./fonts/Qasira.ttf",
  variable: "--font-qasira",
  display: "block",
  weight: "400",
});

export const metadata: Metadata = {
  title: "Likhawat — Graphotherapy and handwriting correction",
  description:
    "Likhawat offers guided graphotherapy sessions. Correct writing patterns and build steadier habits through structured handwriting exercises, online across India and globally.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${sans.variable} ${qasira.variable}`}>
      <body>{children}</body>
    </html>
  );
}
