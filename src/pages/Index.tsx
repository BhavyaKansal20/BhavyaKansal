import { Suspense, lazy, useEffect, useState, useRef } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TechStackScroller from "@/components/TechStackScroller";
import About from "@/components/About";
import ResearchInterests from "@/components/ResearchInterests";
import Timeline from "@/components/Timeline";
import Projects from "@/components/Projects";
import Achievements from "@/components/Achievements";
import Certifications from "@/components/Certifications";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const CodingDashboard = lazy(() => import("@/components/CodingDashboard"));

const DashboardFallback = () => (
  <section id="coding" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
    <div className="max-w-7xl mx-auto">
      <div className="surface-card rounded-3xl p-8 sm:p-12 animate-pulse">
        <div className="h-4 w-40 rounded bg-muted mb-4" />
        <div className="h-8 w-72 rounded bg-muted mb-8" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="h-36 rounded-2xl bg-muted/60" />
          <div className="h-36 rounded-2xl bg-muted/60" />
          <div className="h-36 rounded-2xl bg-muted/60" />
        </div>
      </div>
    </div>
  </section>
);

const Index = () => {
  // Handle hash navigation when component mounts
  useEffect(() => {
    const hash = window.location.hash;
    if (hash) {
      const element = document.querySelector(hash);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    }
  }, []);

  return (
    <div className="relative min-h-screen flex flex-col">
      <div className="site-backdrop" aria-hidden="true" />
      <Navbar />
      <main id="main-content" className="flex-grow relative z-10">
        <Hero />
        <TechStackScroller />
        <About />
        <ResearchInterests />
        <Timeline />
        <Projects />
        <Achievements />
        <Certifications />
        <Suspense fallback={<DashboardFallback />}>
          <CodingDashboard />
        </Suspense>
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default Index;