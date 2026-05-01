import type { Metadata } from "next";
import { Noto_Sans_JP } from "next/font/google";
import "./globals.css";

const notoSansJP = Noto_Sans_JP({
  variable: "--font-noto-sans-jp",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://claudecode.digirise.ai"),
  title: "Claude Code 法人導入支援｜研修・コンサルティング｜株式会社デジライズ",
  description:
    "株式会社デジライズが提供する Claude Code 法人導入支援。Claude Code 研修 × Claude Code コンサルティングの2本柱で、現場〜経営まで一気通貫でサポート。AI導入支援500社以上。限定数社で対応。",
  keywords: [
    "Claude Code",
    "Claude Code 研修",
    "Claude Code コンサル",
    "Claude Code コンサルティング",
    "Claude 研修",
    "Claude コンサル",
    "法人導入",
    "AI駆動経営",
    "デジライズ",
    "AI研修",
    "企業向けAI",
    "Claude Code Routines",
    "Claude Code MCP",
    "Claude Code Skills",
  ],
  manifest: "/site.webmanifest",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: { url: "/apple-touch-icon.png", sizes: "180x180" },
  },
  openGraph: {
    title: "Claude Code 法人導入支援｜研修・コンサルティング｜株式会社デジライズ",
    description:
      "Claude Code 研修 × Claude Code コンサルティングの2本柱で、現場〜経営まで一気通貫でサポート。AI導入支援500社以上。限定数社で対応。",
    locale: "ja_JP",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" className={`${notoSansJP.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
