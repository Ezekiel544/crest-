import type { Metadata, Viewport } from "next";
import { Space_Grotesk } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-space-grotesk",
});

export const metadata: Metadata = {
  title: "Crest | Find Properties Without Excess Fees",
  description:
    "Crest connects renters, landlords and shortlet owners on one secure platform, so you can find, rent, book or list properties without unnecessary fees.",
};

export const viewport: Viewport = {
  themeColor: "#061D52",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={spaceGrotesk.variable}>
      <body>
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
