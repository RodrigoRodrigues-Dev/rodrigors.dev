import {
  Barlow,
  Barlow_Condensed,
  Cormorant_Garamond,
  IBM_Plex_Mono,
} from "next/font/google";

export const barlow = Barlow({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal"],
  display: "swap",
  variable: "--font-barlow",
  fallback: ["Arial", "Helvetica", "sans-serif"],
  adjustFontFallback: true,
});

export const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["600", "800"],
  style: ["normal"],
  display: "swap",
  variable: "--font-barlow-condensed",
  fallback: ["Arial Narrow", "Arial", "sans-serif"],
  adjustFontFallback: true,
});

export const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal"],
  display: "swap",
  variable: "--font-ibm-plex-mono",
  fallback: ["ui-monospace", "Consolas", "monospace"],
  adjustFontFallback: true,
});

export const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500"],
  style: ["normal"],
  display: "swap",
  variable: "--font-cormorant",
  fallback: ["Georgia", "Times New Roman", "serif"],
  adjustFontFallback: true,
});

export const fontVariables = [
  barlow.variable,
  barlowCondensed.variable,
  ibmPlexMono.variable,
  cormorant.variable,
].join(" ");

export const cormorantVariable = cormorant.variable;
