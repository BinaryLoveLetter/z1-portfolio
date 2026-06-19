import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { siteConfig } from "@/data/site";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

const siteUrl = siteConfig.url;

const THEME_COLOR = "#080a08";

export const metadata: Metadata = {
  title: "BinaryLoveLetter's Blog - 个人网站",
  description:
    "个人项目中心，集中展示 AI Agent、Web 平台、桌面工具、写作工具、知识库和多项目集成方案。",
  keywords: [
    "AICG",
    "AI Agent",
    "Web 开发",
    "桌面应用",
    "项目中心",
    "React",
    "Next.js",
    "Electron",
    "FastAPI",
    "个人网站",
  ],
  authors: [{ name: "BinaryLoveLetter" }],
  creator: "BinaryLoveLetter",
  metadataBase: new URL(siteUrl),
  openGraph: {
    type: "website",
    locale: "zh_CN",
    url: siteUrl,
    title: "BinaryLoveLetter's Blog - 个人网站",
    description:
      "集中展示 AI Agent、Web 平台、桌面工具、写作工具、知识库和多项目集成方案。",
    siteName: "BinaryLoveLetter's Blog",
  },
  twitter: {
    card: "summary_large_image",
    title: "BinaryLoveLetter's Blog - 个人网站",
    description:
      "集中展示 AI Agent、Web 平台、桌面工具、写作工具、知识库和多项目集成方案。",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "BinaryLoveLetter",
    url: siteUrl,
    jobTitle: "AI Product Builder",
    knowsAbout: [
      "AI Agent",
      "AI Art Generation",
      "Web Development",
      "Desktop Application Development",
      "React",
      "Next.js",
      "Electron",
      "FastAPI",
    ],
    sameAs: [
      siteConfig.github,
    ],
  };

  return (
    <html lang="zh-CN" className="dark">
      <head>
        <meta name="theme-color" content={THEME_COLOR} />
        <meta name="color-scheme" content="dark" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${plusJakarta.variable} font-sans antialiased`}>{children}</body>
    </html>
  );
}
