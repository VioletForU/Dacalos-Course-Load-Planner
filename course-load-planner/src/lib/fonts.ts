import { DM_Serif_Display, DM_Sans } from "next/font/google";

// Display serif for titles and the units numeral, clean sans for everything else.
export const display = DM_Serif_Display({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
  display: "swap",
});

export const body = DM_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});
