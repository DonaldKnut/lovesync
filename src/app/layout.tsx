import type { Metadata } from "next";
import { Syne, Urbanist } from "next/font/google";
import "./globals.css";

const urbanist = Urbanist({ 
  subsets: ["latin"],
  variable: "--font-urbanist",
  display: "swap",
});

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  display: "swap",
});

export const metadata: Metadata = {
  title: "LoveSync | Divine Connections Redefined",
  description:
    "Experience a world-class, faith-centered Christian dating app designed for meaningful, spiritual connections. Where faith meets love in a cinematic digital sanctuary.",
  keywords:
    "Christian dating, faith-based dating, premium dating app, spiritual connections, Christian singles, LoveSync",
};

import { ThemeProvider } from "@/components/ThemeProvider";
import CinematicOverlay from "@/components/CinematicOverlay";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${urbanist.variable} ${syne.variable} scroll-smooth`} suppressHydrationWarning>
      <body className={`${urbanist.className} antialiased selection:bg-[#d4af37] selection:text-black`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <CinematicOverlay />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
