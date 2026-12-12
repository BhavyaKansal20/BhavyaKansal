import { useState, useEffect, useRef, useCallback } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Menu, X, FileText, Sparkles } from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import {
  Sheet,
  SheetPortal,
  SheetTitle,
  SheetDescription,
  SheetTrigger,
} from "@/components/ui/sheet";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  const leftEyeRef = useRef<HTMLDivElement>(null);
  const rightEyeRef = useRef<HTMLDivElement>(null);
  const leftPupilRef = useRef<HTMLDivElement>(null);
  const rightPupilRef = useRef<HTMLDivElement>(null);

  const mouse = useRef({ x: 0, y: 0 });
  const eyeRaf = useRef<number | null>(null);
  const scrollRaf = useRef<number | null>(null);
  const activeSectionRef = useRef("home");

  useEffect(() => {
    const canHover =
      typeof window !== "undefined" &&
      window.matchMedia?.("(hover: hover) and (pointer: fine)").matches;

    const positionPupil = (eye: HTMLDivElement | null, pupil: HTMLDivElement | null) => {
      if (!eye || !pupil) return;
      const rect = eye.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const angle = Math.atan2(mouse.current.y - cy, mouse.current.x - cx);
      const dist = Math.min(4, Math.hypot(mouse.current.x - cx, mouse.current.y - cy) / 100);
      pupil.style.transform = `translate(${Math.cos(angle) * dist}px, ${Math.sin(angle) * dist}px)`;
    };

    const updateEyes = () => {
      eyeRaf.current = null;
      positionPupil(leftEyeRef.current, leftPupilRef.current);
      positionPupil(rightEyeRef.current, rightPupilRef.current);
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouse.current = { x: e.clientX, y: e.clientY };
      if (eyeRaf.current == null) eyeRaf.current = requestAnimationFrame(updateEyes);
    };

    const sections = ["hero", "about", "research", "timeline", "projects", "achievements", "certifications", "coding", "faq", "contact"];
    const readScroll = () => {
      scrollRaf.current = null;
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(scrollTop / docHeight, 1) : 0);
      setIsScrolled(scrollTop > 20);

      const probe = scrollTop + 140;
      let current = scrollTop < 120 ? "home" : activeSectionRef.current;
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          const top = rect.top + scrollTop;
          if (probe >= top && probe < top + el.offsetHeight) {
            current = id === "hero" ? "home" : id;
            break;
          }
        }
      }
      setActiveSection(current);
    };

    const handleScroll = () => {
      if (scrollRaf.current == null) scrollRaf.current = requestAnimationFrame(readScroll);
    };

    if (canHover) window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });
    readScroll();

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("scroll", handleScroll);
      if (eyeRaf.current != null) cancelAnimationFrame(eyeRaf.current);
      if (scrollRaf.current != null) cancelAnimationFrame(scrollRaf.current);
    };
  }, []);

  useEffect(() => {
    activeSectionRef.current = activeSection;
  }, [activeSection]);

  const desktopNavLinks = [
    { name: "About", path: "#about", section: "about" },
    { name: "Research", path: "#research", section: "research" },
    { name: "Experience", path: "#timeline", section: "timeline" },
    { name: "Projects", path: "#projects", section: "projects" },
    { name: "Recognition", path: "#achievements", section: "achievements" },
    { name: "Stats", path: "#coding", section: "coding" },
    { name: "FAQ", path: "#faq", section: "faq" },
  ];

  const mobileNavLinks = [
    { name: "Home", path: "#hero", section: "home" },
    { name: "About Me", path: "#about", section: "about" },
    { name: "Research & Interests", path: "#research", section: "research" },
    { name: "Experience & Journey", path: "#timeline", section: "timeline" },
    { name: "Selected Work", path: "#projects", section: "projects" },
    { name: "Achievements", path: "#achievements", section: "achievements" },
    { name: "Certifications", path: "#certifications", section: "certifications" },
    { name: "Coding Stats", path: "#coding", section: "coding" },
    { name: "FAQs", path: "#faq", section: "faq" },
    { name: "Contact", path: "#contact", section: "contact" },
  ];

  const closeMenu = useCallback(() => setMobileMenuOpen(false), []);

  useEffect(() => {
    if (mobileMenuOpen) {
      try {
        const active = document.activeElement as HTMLElement | null;
        if (active && typeof active.blur === "function") active.blur();
        document.body.style.overflow = "hidden";
      } catch {
        /* ignore */
      }
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  const openAI = () => {
    window.dispatchEvent(new CustomEvent("open-command-palette"));
  };

  return (
    <>
      <style>{`
        @keyframes nav-slide-in { from { transform: translateX(100%); } to { transform: translateX(0); } }
        @keyframes nav-slide-out { from { transform: translateX(0); } to { transform: translateX(100%); } }
      `}</style>

      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled ? "px-3 sm:px-6 pt-3 sm:pt-4" : "px-0 pt-0"
        }`}
      >
        <nav
          aria-label="Primary navigation"
          className={`mx-auto px-4 sm:px-7 py-3 flex items-center relative transition-all duration-300 overflow-hidden ${
            isScrolled
              ? "max-w-[82rem] rounded-full backdrop-blur-xl bg-white/85 dark:bg-[#090d16]/80 border border-slate-900/10 dark:border-white/10 shadow-[0_10px_35px_-15px_rgba(15,23,42,0.2)] dark:shadow-[0_16px_40px_-15px_rgba(0,0,0,0.7)]"
              : "max-w-full rounded-none backdrop-blur-xl bg-white/75 dark:bg-[#090d16]/70 border-b border-slate-900/8 dark:border-white/10"
          }`}
        >
          {/* Scroll progress bar */}
          <div
            className="absolute bottom-0 left-0 h-[2px] z-[5] bg-accent"
            style={{
              width: `${scrollProgress * 100}%`,
              opacity: isScrolled ? 1 : 0,
              transition: "width 0.15s ease-out, opacity 0.25s ease",
            }}
          />

          {/* Brand */}
          <Link to="/" className="text-lg sm:text-xl font-bold z-10 flex-shrink-0 tracking-tight hover:opacity-90">
            <span className="text-foreground whitespace-nowrap">bhavya</span>
            <span className="text-accent whitespace-nowrap">kansal.dev</span>
          </Link>

          {/* Signature Minimal Interactive Eyes */}
          <div className="hidden xl:flex items-center gap-1.5 z-10 mx-5" aria-hidden="true">
            <div
              ref={leftEyeRef}
              className="w-5 h-5 rounded-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 flex items-center justify-center relative overflow-hidden shadow-inner"
            >
              <div
                ref={leftPupilRef}
                className="w-1.5 h-1.5 bg-slate-900 dark:bg-white rounded-full absolute"
                style={{ transition: "transform 0.08s ease-out" }}
              />
            </div>
            <div
              ref={rightEyeRef}
              className="w-5 h-5 rounded-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 flex items-center justify-center relative overflow-hidden shadow-inner"
            >
              <div
                ref={rightPupilRef}
                className="w-1.5 h-1.5 bg-slate-900 dark:bg-white rounded-full absolute"
                style={{ transition: "transform 0.08s ease-out" }}
              />
            </div>
          </div>

          {/* Right — Navigation */}
          <div className="z-10 flex items-center gap-1.5 flex-shrink-0 ml-auto">
            <div className="hidden lg:flex items-center gap-1">
              {desktopNavLinks.map((link) => {
                const isActive = activeSection === link.section || (link.section === "achievements" && activeSection === "certifications");
                return (
                  <a
                    key={link.name}
                    href={link.path}
                    className={`px-3 py-1.5 rounded-full text-[13px] font-medium transition-all duration-200 whitespace-nowrap ${
                      isActive
                        ? "bg-foreground text-background shadow-sm"
                        : "text-muted-foreground hover:text-foreground hover:bg-secondary/80"
                    }`}
                  >
                    {link.name}
                  </a>
                );
              })}

              <button
                type="button"
                onClick={openAI}
                className="ml-1 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border border-border bg-secondary/60 hover:bg-secondary text-foreground transition-colors"
                title="Open AAGNI AI Assistant (Ctrl+K)"
              >
                <Sparkles className="w-3.5 h-3.5 text-accent" />
                <span>Ask AI</span>
                <kbd className="hidden 2xl:inline-block px-1.5 py-0.5 text-[10px] font-mono rounded bg-background/80 border border-border text-muted-foreground">
                  ⌘K
                </kbd>
              </button>

              <ThemeToggle />

              <a href="mailto:kansalbhavya27@gmail.com" target="_blank" rel="noopener noreferrer">
                <Button
                  size="sm"
                  className="rounded-full gap-1.5 px-4 py-2 text-xs font-semibold bg-foreground text-background hover:opacity-90 ml-1 shadow-sm"
                >
                  Let's talk
                  <ArrowRight className="w-3.5 h-3.5" />
                </Button>
              </a>
            </div>

            {/* Mobile Controls */}
            <div className="flex lg:hidden items-center gap-1.5">
              <button
                type="button"
                onClick={openAI}
                aria-label="Open AI assistant"
                className="inline-flex items-center gap-1 px-2.5 h-9 rounded-full border border-border bg-card/80 text-xs font-semibold text-foreground shadow-sm"
              >
                <Sparkles className="w-3.5 h-3.5 text-accent" />
                <span>AI</span>
              </button>
              <ThemeToggle />
              <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
                <SheetTrigger asChild>
                  <Button
                    type="button"
                    aria-label="Open navigation menu"
                    className="relative flex items-center justify-center w-9 h-9 rounded-full bg-foreground hover:bg-foreground/90 text-background shadow-sm p-0"
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                  >
                    <Menu className="h-4.5 w-4.5" />
                  </Button>
                </SheetTrigger>

                <SheetPortal>
                  <div
                    className={`fixed inset-0 z-[9998] bg-black/60 backdrop-blur-sm transition-opacity duration-300 ease-in-out ${
                      mobileMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
                    }`}
                    onClick={closeMenu}
                  />

                  <div
                    className="fixed inset-y-0 right-0 z-[9999] h-full border-l border-border bg-background shadow-2xl transform overflow-y-auto"
                    aria-hidden={!mobileMenuOpen}
                    style={{
                      animation: mobileMenuOpen
                        ? "nav-slide-in 260ms forwards ease-out"
                        : "nav-slide-out 260ms forwards ease-in",
                      willChange: "transform",
                      width: "min(85vw, 380px)",
                    }}
                  >
                    <div className="p-6 h-full w-full flex flex-col">
                      <Button
                        type="button"
                        onClick={closeMenu}
                        aria-label="Close navigation menu"
                        className="absolute right-4 top-4 w-9 h-9 rounded-full bg-secondary hover:bg-secondary/80 border border-border flex items-center justify-center p-0 z-10 text-foreground"
                      >
                        <X className="h-4.5 w-4.5" />
                      </Button>

                      <div className="pt-8 flex-1">
                        <SheetTitle className="text-lg font-bold tracking-tight">Navigation</SheetTitle>
                        <SheetDescription className="text-xs text-muted-foreground mt-1 mb-5">
                          Bhavya Kansal · AI/ML Portfolio
                        </SheetDescription>

                        <nav className="flex flex-col gap-1 w-full">
                          {mobileNavLinks.map((link) => (
                            <a
                              key={link.name}
                              href={link.path}
                              onClick={closeMenu}
                              className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                                activeSection === link.section
                                  ? "bg-foreground text-background"
                                  : "text-foreground hover:bg-secondary"
                              }`}
                            >
                              {link.name}
                            </a>
                          ))}
                        </nav>
                      </div>

                      <div className="pt-4 border-t border-border space-y-2.5">
                        <a
                          href="/Bhavya-Kansal-Resume.pdf"
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={closeMenu}
                          className="block"
                        >
                          <Button variant="outline" className="w-full rounded-full gap-2 py-5 text-sm font-semibold">
                            <FileText className="w-4 h-4" />
                            View Resume (PDF)
                          </Button>
                        </a>
                        <a
                          href="mailto:kansalbhavya27@gmail.com"
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={closeMenu}
                          className="block"
                        >
                          <Button className="w-full rounded-full gap-2 py-5 text-sm font-semibold bg-foreground text-background hover:opacity-90">
                            Let's talk
                            <ArrowRight className="w-4 h-4" />
                          </Button>
                        </a>
                      </div>
                    </div>
                  </div>
                </SheetPortal>
              </Sheet>
            </div>
          </div>
        </nav>
      </header>
    </>
  );
};

export default Navbar;
