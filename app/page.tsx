"use client";

import dynamic from "next/dynamic";
import ParticleBackground from "@/components/ParticleBackground";
import MouseGlow from "@/components/MouseGlow";
import LoadingScreen from "@/components/LoadingScreen";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ScrollProgress from "@/components/ScrollProgress";
import BackToTop from "@/components/BackToTop";

const About = dynamic(() => import("@/components/About"));
const Skills = dynamic(() => import("@/components/Skills"));
const Projects = dynamic(() => import("@/components/Projects"));
const Timeline = dynamic(() => import("@/components/Timeline"));
const Achievements = dynamic(() => import("@/components/Achievements"));
const Testimonials = dynamic(() => import("@/components/Testimonials"));
const Contact = dynamic(() => import("@/components/Contact"));
const CallToAction = dynamic(() => import("@/components/CallToAction"));
const Footer = dynamic(() => import("@/components/Footer"));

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
