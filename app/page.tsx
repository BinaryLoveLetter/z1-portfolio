import dynamic from "next/dynamic";
import LoadingScreen from "@/components/LoadingScreen";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ScrollProgress from "@/components/ScrollProgress";
import BackToTop from "@/components/BackToTop";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Timeline from "@/components/Timeline";
import Achievements from "@/components/Achievements";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import CallToAction from "@/components/CallToAction";
import Footer from "@/components/Footer";

const ParticleBackground = dynamic(() => import("@/components/ParticleBackground"), { ssr: false });
const MouseGlow = dynamic(() => import("@/components/MouseGlow"), { ssr: false });

export default function Home() {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-primary focus:text-background focus:rounded-lg focus:text-sm focus:font-medium"
      >
        跳到主要内容
      </a>
      <LoadingScreen />
      <main id="main-content" className="min-h-screen bg-background">
        <ParticleBackground />
        <MouseGlow />
        <ScrollProgress />
        <Navbar />
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Timeline />
        <Achievements />
        <Testimonials />
        <Contact />
        <CallToAction />
        <Footer />
        <BackToTop />
      </main>
    </>
  );
}