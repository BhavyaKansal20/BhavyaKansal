import { useEffect, useState, useRef } from "react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { useTiltCard } from "@/hooks/useTiltCard";

const CountValue = ({ target, suffix = "", visible }: { target: number; suffix?: string; visible: boolean }) => {
  const [val, setVal] = useState(0);
  const raf = useRef<number | null>(null);

  useEffect(() => {
    if (!visible) return;
    const start = performance.now();
    const duration = 900;
    const step = (ts: number) => {
      const p = Math.min((ts - start) / duration, 1);
      setVal(Math.round(p * target));
      if (p < 1) raf.current = requestAnimationFrame(step);
    };
    raf.current = requestAnimationFrame(step);
    return () => {
      if (raf.current) cancelAnimationFrame(raf.current);
    };
  }, [visible, target]);

  return (
    <>
      {val}
      {suffix}
    </>
  );
};

const About = () => {
  const { ref: aboutRef, isVisible: aboutVisible } = useScrollAnimation();
  const tilt = useTiltCard();

  const skillGroups = [
    {
      title: "Languages & Foundations",
      items: ["Python (Expert)", "HTML/CSS/JS", "TypeScript", "Java (Intermediate)", "SQL", "C++"],
    },
    {
      title: "ML / DL & Architectures",
      items: [
        "TensorFlow",
        "Keras",
        "PyTorch",
        "Scikit-learn",
        "XGBoost",
        "OpenCV",
        "MediaPipe",
        "CNN",
        "MobileNetV2",
        "EfficientNet-B0",
        "LSTM / BiLSTM",
        "GANs",
        "Transformers",
      ],
    },
    {
      title: "NLP, GenAI & Data",
      items: [
        "LLM Fine-Tuning",
        "PEFT / LoRA",
        "RAG Pipelines",
        "ReAct Agent Patterns",
        "HuggingFace",
        "LangChain",
        "Pandas",
        "NumPy",
        "Matplotlib",
        "Seaborn",
        "EDA",
      ],
    },
    {
      title: "Web, Databases & Cloud",
      items: [
        "FastAPI",
        "Flask",
        "Next.js 15",
        "React",
        "PostgreSQL",
        "Prisma",
        "MongoDB",
        "SQLite",
        "Hugging Face Spaces",
        "Render",
        "Vercel",
        "Docker",
        "Google Cloud",
        "Git",
      ],
    },
  ];

  const stats = [
    { target: 1, suffix: "+", label: "Years Experience" },
    { target: 12, suffix: "+", label: "Projects Shipped" },
    { target: 6, suffix: " Mo", label: "IIT Ropar Research" },
    { target: 500, suffix: "+", label: "Students Engaged" },
  ];

  return (
    <section id="about" ref={aboutRef} className="py-20 sm:py-24 bg-transparent relative overflow-hidden">
      <div className="aurora-bg" aria-hidden />
      <div className="max-w-7xl mx-auto px-5 sm:px-6 relative z-10">
        {/* Editorial header */}
        <div className={`mb-12 sm:mb-16 ${aboutVisible ? "scroll-animate" : "opacity-0"}`}>
          <span className="eyebrow">About Me</span>
          <div className="flex items-end justify-between gap-6 flex-wrap mt-5">
            <div className="flex items-end gap-5 flex-wrap">
              <h2 className="display-heading text-[2.45rem] sm:text-5xl md:text-7xl font-bold whitespace-nowrap tracking-tight">
                Bhavya Kansal
              </h2>
              <div className="pb-1.5">
                <p className="text-base text-foreground/85 font-semibold">
                  Multidisciplinary AI Researcher &amp; Developer · B.E. DS&amp;AI, TIET
                </p>
                <p className="text-sm text-muted-foreground">Patiala, Punjab, India</p>
              </div>
            </div>

            {/* Subtle clay/glass affiliation crests */}
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="clay-well inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-border/80 text-xs font-semibold text-foreground">
                <img src="/tiet_logo.png" alt="TIET" loading="lazy" className="w-4 h-4 object-contain" />
                <span>TIET Patiala</span>
              </div>
              <div className="clay-well inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-border/80 text-xs font-semibold text-foreground">
                <img src="/multimodex-logo.png" alt="MultiModex AI" loading="lazy" className="w-4 h-4 rounded-sm object-contain" />
                <span>MultiModex AI Founder</span>
              </div>
              <div className="clay-well inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-border/80 text-xs font-semibold text-foreground">
                <img src="/codemetrics-logo.webp" alt="Code Metrics" loading="lazy" className="w-4 h-4 rounded-sm object-contain" />
                <span>General Secretary</span>
              </div>
            </div>
          </div>
          <div className="section-rule mt-8" />
        </div>

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          {/* Left — Bio */}
          <div className={`space-y-7 ${aboutVisible ? "scroll-animate scroll-animate-delay-1" : "opacity-0"}`}>
            <div className="space-y-4 text-base sm:text-[17px] text-muted-foreground leading-relaxed">
              <p style={{ textAlign: "justify" }}>
                I'm an undergraduate student pursuing a{" "}
                <span className="text-foreground font-semibold">
                  Bachelor of Engineering in Data Science and Artificial Intelligence
                </span>{" "}
                at Thapar Institute of Engineering and Technology, Patiala.
              </p>
              <p style={{ textAlign: "justify" }}>
                My journey in technology has been driven by a consistent interest: understanding how
                intelligent systems work and figuring out how to make them useful beyond experimentation.
              </p>
              <p style={{ textAlign: "justify" }}>
                I previously completed a six-month{" "}
                <span className="text-foreground font-semibold">
                  AI/ML Developer and Research Internship at IIT Ropar in collaboration with NIELIT Ropar
                </span>
                , where I worked on applied AI projects involving computer vision, healthcare applications,
                classification, image restoration, gesture recognition, and intelligent systems.
              </p>
              <p style={{ textAlign: "justify" }}>
                Today, my interests span Generative AI, Large Language Models, agentic frameworks,
                multimodal intelligence, explainable AI, and robotics.
              </p>
              <p style={{ textAlign: "justify" }}>
                Alongside academics and research, I founded{" "}
                <span className="text-foreground font-semibold">MultiModex AI</span>, an initiative focused on
                building intelligent AI-powered products. I also serve as the{" "}
                <span className="text-foreground font-semibold">
                  General Secretary of Code Metrics Research Society at TIET
                </span>
                , contributing to technical initiatives and the student developer ecosystem.
              </p>
              <p style={{ textAlign: "justify" }}>
                I enjoy working at the intersection of research, engineering, and product development — where
                ideas become systems people can actually use.
              </p>
            </div>

            {/* Stat tiles */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 pt-1">
              {stats.map((s, i) => (
                <div
                  key={s.label}
                  className={`stat-tile text-center p-4 rounded-2xl ${
                    aboutVisible ? `scroll-animate scroll-animate-delay-${Math.min(i + 2, 5)}` : "opacity-0"
                  }`}
                >
                  <p className="text-2xl sm:text-3xl font-bold text-foreground tabular-nums">
                    <CountValue target={s.target} suffix={s.suffix} visible={aboutVisible} />
                  </p>
                  <p className="text-[11px] text-muted-foreground mt-1 uppercase tracking-wider font-medium">
                    {s.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right — Tech Arsenal (3D tilt liquid glass) */}
          <div
            ref={tilt.cardRef}
            onMouseMove={tilt.onMouseMove}
            onMouseLeave={tilt.onMouseLeave}
            onClick={(e) => {
              const rect = tilt.cardRef.current?.getBoundingClientRect();
              if (!rect || !tilt.cardRef.current) return;
              const ripple = document.createElement("div");
              ripple.className = "card-ripple-effect";
              ripple.style.left = `${e.clientX - rect.left}px`;
              ripple.style.top = `${e.clientY - rect.top}px`;
              tilt.cardRef.current.appendChild(ripple);
              setTimeout(() => ripple.remove(), 650);
            }}
            className={`glass-card rounded-3xl p-6 md:p-8 shadow-xl relative overflow-hidden ${
              aboutVisible ? "scroll-animate scroll-animate-delay-2" : "opacity-0"
            }`}
          >
            <div ref={tilt.spotRef} className="card-spotlight" />

            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold">Tech Arsenal</h3>
              <span className="text-[11px] uppercase tracking-[0.2em] text-accent font-semibold">
                Full Lifecycle Stack
              </span>
            </div>

            <div className="space-y-6">
              {skillGroups.map((group) => (
                <div key={group.title}>
                  <h4 className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground mb-3 font-semibold">
                    {group.title}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((skill) => (
                      <span
                        key={skill}
                        className="tech-chip px-3 py-1.5 bg-white/85 dark:bg-white/5 text-foreground rounded-full text-xs sm:text-sm font-medium border border-border hover:border-accent/60"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
