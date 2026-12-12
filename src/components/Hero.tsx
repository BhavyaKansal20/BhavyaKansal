import { Button } from "@/components/ui/button";
import { ArrowRight, Download, Github, Linkedin, Sparkles } from "lucide-react";

const Hero = () => {
  const specializations = [
    "Generative AI in Healthcare & Robotics",
    "LLMs & Agentic Frameworks",
    "Computer Vision & Deep Learning",
  ];

  const proofPoints = [
    { label: "TIET Patiala", sub: "B.E. Data Science & AI" },
    { label: "IIT Ropar × NIELIT", sub: "6-Mo AI/ML Research Intern" },
    { label: "MultiModex AI", sub: "Founder" },
    { label: "Code Metrics Society", sub: "General Secretary" },
  ];

  return (
    <section
      id="hero"
      className="relative overflow-hidden pt-24 sm:pt-28 pb-14 sm:pb-20"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 relative z-10">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Content */}
          <div className="lg:col-span-7 space-y-6">
            {/* Domain Positioning Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-accent/25 bg-accent/8 dark:bg-accent/15 text-accent text-xs font-semibold tracking-wide">
              <span className="w-2 h-2 rounded-full bg-emerald-500 flex-shrink-0" />
              <span>Multidisciplinary AI Researcher &amp; Developer · Patiala, India</span>
            </div>

            {/* Display Headline */}
            <div className="space-y-4">
              <h1 className="display-heading text-[2.1rem] leading-[1.08] sm:text-5xl xl:text-[3.5rem] font-extrabold tracking-tight">
                Multidisciplinary AI Researcher &amp;{" "}
                <span className="text-accent">Developer</span>.
              </h1>

              {/* Specialization Track Pills */}
              <div className="flex flex-wrap gap-2 pt-1">
                {specializations.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center px-3 py-1 rounded-lg text-xs sm:text-[13px] font-semibold bg-card border border-border text-foreground shadow-xs"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            {/* Core Narrative */}
            <div className="space-y-3.5 text-[15px] sm:text-[17px] text-muted-foreground leading-relaxed max-w-2xl">
              <p>
                I’m <span className="text-foreground font-semibold">Bhavya Kansal</span> — a
                multidisciplinary AI researcher and developer focused on Generative AI, healthcare
                intelligence, computer vision, robotics, and agentic systems.
              </p>
              <p>
                I work across the entire engineering lifecycle — from exploring research ideas and
                designing ML architectures to building, integrating, deploying, and evaluating
                real-world AI applications.
              </p>
            </div>

            {/* Primary Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Button
                size="lg"
                className="rounded-full gap-2 px-6 sm:px-7 py-5.5 text-sm sm:text-base font-semibold bg-foreground text-background hover:opacity-90 shadow-md transition-all"
                onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
              >
                Explore Projects
                <ArrowRight className="w-4 h-4" />
              </Button>

              <Button
                size="lg"
                variant="outline"
                className="rounded-full gap-2 px-6 sm:px-7 py-5.5 text-sm sm:text-base font-semibold border-border bg-card/80 hover:bg-secondary text-foreground transition-all"
                onClick={() => window.open("/Bhavya-Kansal-Resume.pdf", "_blank")}
              >
                View Resume
                <Download className="w-4 h-4" />
              </Button>

              <button
                type="button"
                onClick={() => window.dispatchEvent(new CustomEvent("open-command-palette"))}
                className="hidden sm:inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-semibold text-muted-foreground hover:text-foreground border border-border/80 bg-card/60 hover:bg-card transition-colors"
                aria-label="Ask AAGNI AI assistant"
              >
                <Sparkles className="w-3.5 h-3.5 text-accent" />
                <span>Ask AI</span>
                <kbd className="px-1.5 py-0.5 rounded bg-secondary text-[10px] font-mono border border-border">
                  Ctrl+K
                </kbd>
              </button>
            </div>

            {/* Compact Institutional Proof Strip + Social Icons */}
            <div className="pt-4 border-t border-border/70 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-x-6 gap-y-2">
                {proofPoints.map((pt) => (
                  <div key={pt.label} className="leading-tight">
                    <p className="text-xs font-bold text-foreground">{pt.label}</p>
                    <p className="text-[11px] text-muted-foreground">{pt.sub}</p>
                  </div>
                ))}
              </div>

              <div className="flex items-center gap-2 flex-shrink-0">
                <a
                  href="https://github.com/BhavyaKansal20"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="w-9 h-9 rounded-full border border-border bg-card hover:border-accent/40 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href="https://www.linkedin.com/in/kansal20"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="w-9 h-9 rounded-full border border-border bg-card hover:border-accent/40 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href="https://g.dev/kansalbhavya20"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Google Developer profile"
                  className="px-3 h-9 rounded-full border border-border bg-card hover:border-accent/40 flex items-center justify-center text-xs font-semibold text-muted-foreground hover:text-foreground transition-colors"
                >
                  g.dev
                </a>
              </div>
            </div>
          </div>

          {/* Right Content — Editorial Portrait Card */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-[440px] lg:max-w-none rounded-3xl p-2 bg-card border border-border shadow-[0_20px_50px_-18px_rgba(15,23,42,0.18)] dark:shadow-[0_28px_60px_-20px_rgba(0,0,0,0.75)] group">
              <div className="relative rounded-2xl overflow-hidden bg-slate-900">
                <img
                  src="/Bhavya-Kansal-PFP.jpg?v=20261213"
                  alt="Bhavya Kansal — AI/ML Engineer & Researcher"
                  loading="eager"
                  decoding="async"
                  width={1100}
                  height={1100}
                  {...({ fetchpriority: "high" } as Record<string, string>)}
                  className="w-full h-[320px] sm:h-[420px] lg:h-[490px] object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                />

                {/* Clean bottom readability scrim */}
                <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-slate-950/90 via-slate-950/45 to-transparent pointer-events-none" />

                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3 text-white">
                  <div>
                    <p className="text-sm sm:text-base font-semibold tracking-tight text-white">
                      AI/ML · Research &amp; Collaborations
                    </p>
                    <p className="text-xs text-slate-300 mt-0.5">
                      Building production AI systems at TIET &amp; MultiModex AI
                    </p>
                  </div>
                  <span className="text-xs text-white/90 whitespace-nowrap font-medium bg-white/10 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/15">
                    जय श्री राम 🙏❤️
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
