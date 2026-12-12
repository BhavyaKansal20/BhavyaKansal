import { Button } from "@/components/ui/button";
import { ArrowRight, Download, Sparkles } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { useTiltCard } from "@/hooks/useTiltCard";

const Hero = () => {
  const { ref: heroRef, isVisible: heroVisible } = useScrollAnimation();
  const portraitTilt = useTiltCard(5);

  const domainTracks = [
    {
      label: "Generative AI in Healthcare & Robotics",
      dotClass: "bg-emerald-500",
    },
    {
      label: "LLMs & Agentic Frameworks",
      dotClass: "bg-indigo-500",
    },
  ];

  return (
    <section
      id="hero"
      ref={heroRef}
      className="min-h-[88vh] bg-transparent relative overflow-hidden pt-24 sm:pt-24 pb-14 sm:pb-16"
    >
      {/* Decorative floating blobs — GPU-composited CSS transforms */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-6 sm:left-10 w-24 h-24 rounded-full bg-indigo-400/20 blur-2xl animate-float" />
        <div
          className="absolute top-36 right-8 sm:right-20 w-36 h-36 rounded-full bg-sky-400/20 blur-3xl animate-float"
          style={{ animationDelay: "1s" }}
        />
        <div
          className="absolute bottom-28 left-1/4 w-28 h-28 rounded-full bg-violet-400/18 blur-2xl animate-float"
          style={{ animationDelay: "2s" }}
        />
        <div
          className="absolute top-1/3 right-1/3 w-20 h-20 rounded-full bg-cyan-400/20 blur-xl animate-float"
          style={{ animationDelay: "0.5s" }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-6 grid lg:grid-cols-2 gap-10 lg:gap-10 items-center relative z-10">
        {/* Command palette hint */}
        <div className="absolute top-0.5 right-6 z-20 hidden sm:block">
          <button
            type="button"
            onClick={() => window.dispatchEvent(new CustomEvent("open-command-palette"))}
            className="glass-card px-4 py-2 rounded-full text-sm font-medium text-foreground/90 hover:text-foreground transition-all flex items-center gap-2 cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-accent" />
            <span>
              Press{" "}
              <kbd className="px-2 py-0.5 mx-1 bg-secondary border border-border rounded text-xs font-semibold">
                Ctrl+K
              </kbd>{" "}
              to open the AI assistant
            </span>
          </button>
        </div>

        {/* Left content */}
        <div className={`space-y-6 sm:space-y-7 ${heroVisible ? "scroll-animate" : "opacity-0"}`}>
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="eyebrow">Portfolio — Bhavya Kansal</span>
          </div>

          {/* Domain positioning tracks with clay/glass luster */}
          <div className="flex flex-wrap gap-2">
            {domainTracks.map((track) => (
              <span
                key={track.label}
                className="clay-well inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs sm:text-[13px] font-semibold text-foreground border border-border/80"
              >
                <span className={`w-2 h-2 rounded-full ${track.dotClass} animate-pulse flex-shrink-0`} />
                {track.label}
              </span>
            ))}
          </div>

          <h1 className="text-[2.2rem] leading-[1.06] sm:text-5xl md:text-[3.4rem] font-bold tracking-tight">
            <span className="display-heading">MultiDisciplinary </span>
            <span className="gradient-text">AI Researcher</span>
            <span className="display-heading">
              {" "}
              &amp; Developer — Generative AI, Healthcare, Robotics &amp; Agentic LLMs.
            </span>
          </h1>

          <p className="text-base sm:text-lg text-muted-foreground max-w-xl leading-relaxed" style={{ textAlign: "justify" }}>
            I’m <span className="text-foreground font-semibold">Bhavya Kansal</span> — a multidisciplinary
            AI researcher and developer focused on Generative AI, healthcare intelligence, computer
            vision, robotics, and agentic systems.
          </p>

          <p className="text-sm sm:text-base text-muted-foreground max-w-xl leading-relaxed" style={{ textAlign: "justify" }}>
            I work across the entire engineering lifecycle — from exploring research ideas and designing
            ML architectures to building, integrating, deploying, and evaluating real-world AI applications.
          </p>

          <div className="flex flex-wrap gap-3.5 sm:gap-4 pt-1">
            <Button
              size="lg"
              className="rounded-full gap-2 px-7 sm:px-8 py-6 text-sm sm:text-base font-medium shadow-lg shadow-indigo-500/15 hover:shadow-xl hover:shadow-indigo-500/25 transition-all"
              onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
            >
              View my work
              <ArrowRight className="w-5 h-5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="rounded-full gap-2 px-7 sm:px-8 py-6 text-sm sm:text-base font-medium border-2 border-foreground/80 bg-card/60 backdrop-blur-md hover:bg-foreground hover:text-background transition-all"
              onClick={() => window.open("/Bhavya-Kansal-Resume.pdf", "_blank")}
            >
              View Resume
              <Download className="w-5 h-5" />
            </Button>
          </div>
        </div>

        {/* Right content — profile image with orbiting liquid-glass halo & 3D tilt */}
        <div
          className={`relative mt-6 lg:mt-6 ${heroVisible ? "scroll-animate scroll-animate-delay-2" : "opacity-0"}`}
        >
          {/* Unique Hero Orbital Aura behind portrait */}
          <div
            aria-hidden="true"
            className="hidden sm:block absolute -inset-4 rounded-[2.25rem] border border-dashed border-accent/25 pointer-events-none animate-slow-orbit opacity-50"
          />

          <div
            ref={portraitTilt.cardRef}
            onMouseMove={portraitTilt.onMouseMove}
            onMouseLeave={portraitTilt.onMouseLeave}
            className="glass-card relative rounded-3xl overflow-hidden shadow-2xl group foil-sweep"
          >
            <div ref={portraitTilt.spotRef} className="card-spotlight" />

            <div className="rounded-3xl p-1.5 bg-white/75 dark:bg-black/30 relative">
              <img
                src="/Bhavya-Kansal-PFP.jpg?v=20260509"
                alt="Bhavya Kansal — Multidisciplinary AI Researcher & Developer"
                loading="eager"
                decoding="async"
                {...({ fetchpriority: "high" } as Record<string, string>)}
                className="w-full h-[360px] sm:h-[480px] md:h-[540px] object-cover object-top rounded-2xl transition-transform duration-500 group-hover:scale-[1.03]"
              />
              {/* Bottom legibility gradient & caption anchored over portrait frame */}
              <div
                aria-hidden="true"
                className="absolute inset-x-1.5 bottom-1.5 h-40 rounded-b-2xl bg-gradient-to-t from-black/85 via-black/45 to-transparent pointer-events-none z-10"
              />
              <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4 rounded-2xl p-4 sm:p-5 text-white z-20 pointer-events-none">
                <p className="text-base sm:text-lg font-semibold text-white drop-shadow-sm">
                  Generative AI · Healthcare &amp; Robotics · LLMs
                </p>
                <p className="text-xs sm:text-sm text-white/90 mt-1.5">जय श्री राम 🙏❤️</p>
              </div>
              {/* Dark-mode vignette */}
              <div
                className="absolute inset-0 rounded-2xl pointer-events-none hidden dark:block"
                style={{
                  background:
                    "radial-gradient(circle at center, transparent 35%, rgba(0,0,0,0.18) 72%, rgba(0,0,0,0.45) 100%)",
                }}
              />
              {/* Light-mode subtle highlight */}
              <div
                className="absolute inset-0 rounded-2xl pointer-events-none block dark:hidden"
                aria-hidden
                style={{
                  background:
                    "radial-gradient(circle at 62% 34%, rgba(255,255,255,0.75) 0%, rgba(255,255,255,0.28) 10%, transparent 28%)",
                  mixBlendMode: "screen",
                  opacity: 0.22,
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
