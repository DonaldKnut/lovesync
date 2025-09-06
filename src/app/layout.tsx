import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "LoveSync - Christian Dating App | Coming Soon",
  description:
    "Find your soulmate through faith-based connections. LoveSync brings together Christian singles who share your values and beliefs. Coming soon to iOS and Android.",
  keywords:
    "Christian dating, faith-based dating, Christian singles, soulmate, Christian relationships, LoveSync",
  authors: [{ name: "LoveSync Team" }],
  openGraph: {
    title: "LoveSync - Christian Dating App",
    description:
      "Find your soulmate through faith-based connections. Coming soon!",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} antialiased`}>{children}</body>
    </html>
  );
}






