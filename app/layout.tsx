import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

const siteUrl = "https://your-portfolio-url.com";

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
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "NewHuman Project Center",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "NewHuman 项目中心 - 个人网站",
    description:
      "集中展示 AI Agent、Web 平台、桌面工具、写作工具、知识库和多项目集成方案。",
    images: ["/og-image.png"],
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
      "https://github.com/yourusername",
      "https://linkedin.com/in/yourusername",
      "https://twitter.com/yourusername",
    ],
  };

  return (
    <html lang="zh-CN" className="dark">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${inter.className} antialiased`}>{children}</body>
    </html>
  );
}
