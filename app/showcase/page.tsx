import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import ScrollProgress from "@/components/ScrollProgress";
import Showcase from "@/components/Showcase";
import Footer from "@/components/Footer";
import zhCN from "@/locales/zh-CN";

export const metadata: Metadata = {
  title: "动效艺境 - BinaryLoveLetter",
  description: "BinaryLoveLetter 的动效实验、二进制情书和光影序章交互工作台。",
  alternates: {
    canonical: "/showcase",
  },
};

export default function ShowcasePage() {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-background focus:shadow-glow-md focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background"
      >
        {zhCN.common.skipToContent}
      </a>
      <main id="main-content" tabIndex={-1} className="min-h-[100dvh] bg-transparent pt-16 focus:outline-none">
        <ScrollProgress />
        <Navbar />
        <Showcase />
      </main>
      <Footer />
    </>
  );
}
