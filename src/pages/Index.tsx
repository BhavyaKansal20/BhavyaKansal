import { Suspense, lazy, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TechStackScroller from "@/components/TechStackScroller";
import About from "@/components/About";
import ResearchInterests from "@/components/ResearchInterests";
import InteractiveDotGrid from "@/components/InteractiveDotGrid";

// Code-split heavy below-the-fold sections to minimize initial bundle & improve LCP
const Timeline = lazy(() => import("@/components/Timeline"));
const Projects = lazy(() => import("@/components/Projects"));
const Achievements = lazy(() => import("@/components/Achievements"));
const Certifications = lazy(() => import("@/components/Certifications"));
const CodingDashboard = lazy(() => import("@/components/CodingDashboard"));
const FAQ = lazy(() => import("@/components/FAQ"));
const Contact = lazy(() => import("@/components/Contact"));
const Footer = lazy(() => import("@/components/Footer"));

const SectionFallback = () => <div className="py-16 bg-transparent" aria-hidden="true" />;

const Index = () => {
  useEffect(() => {
    const hash = window.location.hash;
    if (hash) {
      const scrollWhenReady = () => {
        const element = document.querySelector(hash);
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      };
      const t1 = window.setTimeout(scrollWhenReady, 150);
      const t2 = window.setTimeout(scrollWhenReady, 600);
      return () => {
        window.clearTimeout(t1);
        window.clearTimeout(t2);
      };
    }
  }, []);

  return (
    <div className="bg-background min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow relative z-10 bg-background shadow-[0_20px_50px_rgba(0,0,0,0.42)] rounded-b-[2.5rem] sm:rounded-b-[3rem] overflow-x-clip">
        {/* Interactive Dot-Matrix Background (Cursor Spotlight + Repel + Water Ripple) */}
        <div
          aria-hidden="true"
          className="sticky top-0 h-screen -mb-[100vh] w-full z-0 pointer-events-none overflow-hidden"
        >
          <InteractiveDotGrid />
        </div>

        <Hero />
        <TechStackScroller />
        <About />
        <ResearchInterests />

        <Suspense fallback={<SectionFallback />}>
          <Timeline />
        </Suspense>

        <Suspense fallback={<SectionFallback />}>
          <Projects />
        </Suspense>

        <Suspense fallback={<SectionFallback />}>
          <Achievements />
        </Suspense>

        <Suspense fallback={<SectionFallback />}>
          <Certifications />
        </Suspense>

        <Suspense fallback={<SectionFallback />}>
          <CodingDashboard />
        </Suspense>

        <Suspense fallback={<SectionFallback />}>
          <FAQ />
        </Suspense>

        <Suspense fallback={<SectionFallback />}>
          <Contact />
        </Suspense>
      </main>

      <Suspense fallback={<div className="h-40 bg-[#0a0a0a]" />}>
        <Footer />
      </Suspense>
    </div>
  );
};

export default Index;
