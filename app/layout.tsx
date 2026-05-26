import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { siteConfig } from "@/data/site";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], display: "swap" });

const siteUrl = siteConfig.url;

const THEME_COLOR = "#0a0a0a";

export const metadata: Metadata = {
  title: "NewHuman 项目中心 - 个人网站",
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
  authors: [{ name: "NewHuman" }],
  creator: "NewHuman",
  metadataBase: new URL(siteUrl),
  openGraph: {
    type: "website",
    locale: "zh_CN",
    url: siteUrl,
    title: "NewHuman 项目中心 - 个人网站",
    description:
      "集中展示 AI Agent、Web 平台、桌面工具、写作工具、知识库和多项目集成方案。",
    siteName: "NewHuman Project Center",
  },
  twitter: {
    card: "summary_large_image",
    title: "NewHuman 项目中心 - 个人网站",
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
    name: "NewHuman",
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
      <body className={`${inter.className} antialiased`}>{children}</body>
    </html>
  );
}