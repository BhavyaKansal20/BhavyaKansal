import { BrainCircuit, HeartPulse, ScanEye, Bot, Workflow, ShieldCheck } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { useTiltCard } from "@/hooks/useTiltCard";

interface InterestArea {
  num: string;
  title: string;
  description: string;
  icon: typeof BrainCircuit;
  accentColor: string;
  badgeClass: string;
  tag: string;
}

const areas: InterestArea[] = [
  {
    num: "01",
    title: "Generative AI & LLMs",
    description:
      "Exploring large language models, retrieval-augmented generation, multimodal models, model integration, prompt engineering, and agentic workflows.",
    icon: BrainCircuit,
    accentColor: "#6366f1",
    badgeClass: "text-indigo-600 dark:text-indigo-400",
    tag: "Foundation Models & RAG",
  },
  {
    num: "02",
    title: "AI in Healthcare",
    description:
      "Developing and exploring machine learning approaches for medical imaging, disease-risk prediction, explainable AI, and intelligent healthcare applications.",
    icon: HeartPulse,
    accentColor: "#10b981",
    badgeClass: "text-emerald-600 dark:text-emerald-400",
    tag: "Clinical Diagnostics & XAI",
  },
  {
    num: "03",
    title: "Computer Vision & Deep Learning",
    description:
      "Working with visual recognition, image classification, facial analysis, image restoration, object perception, and deep neural network architectures.",
    icon: ScanEye,
    accentColor: "#8b5cf6",
    badgeClass: "text-violet-600 dark:text-violet-400",
    tag: "Perception & Restoration",
  },
  {
    num: "04",
    title: "Robotics & Intelligent Systems",
    description:
      "Exploring robotic simulation, kinematics, motion planning, control systems, perception, and the intersection of AI with physical-world interaction.",
    icon: Bot,
    accentColor: "#f59e0b",
    badgeClass: "text-amber-600 dark:text-amber-400",
    tag: "Embodied & Physical AI",
  },
  {
    num: "05",
    title: "Agentic & Multimodal AI",
    description:
      "Interested in systems that combine multiple modalities, tools, models, and autonomous workflows to solve complex tasks.",
    icon: Workflow,
    accentColor: "#0ea5e9",
    badgeClass: "text-sky-600 dark:text-sky-400",
    tag: "Autonomous Tool Orchestration",
  },
  {
    num: "06",
    title: "Explainable & Responsible AI",
    description:
      "Exploring model interpretability, evaluation, uncertainty, transparency, and the responsible application of AI in sensitive domains.",
    icon: ShieldCheck,
    accentColor: "#f43f5e",
    badgeClass: "text-rose-600 dark:text-rose-400",
    tag: "Trustworthy & Interpretable ML",
  },
];

const InterestCard = ({
  area,
  index,
  isVisible,
}: {
  area: InterestArea;
  index: number;
  isVisible: boolean;
}) => {
  const tilt = useTiltCard(6);
  const Icon = area.icon;

  return (
    <article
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
      className={`glass-card group rounded-3xl p-6 sm:p-7 flex flex-col justify-between relative overflow-hidden foil-sweep ${
        isVisible ? `scroll-animate scroll-animate-delay-${Math.min((index % 3) + 1, 4)}` : "opacity-0"
      }`}
    >
      <div ref={tilt.spotRef} className="card-spotlight" />

      {/* Top colored telemetry line that expands smoothly on hover */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-0 h-[2.5px] w-16 group-hover:w-full transition-all duration-500 ease-out"
        style={{
          background: `linear-gradient(90deg, ${area.accentColor}, transparent)`,
        }}
      />

      <div>
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2.5">
            <span className="text-xs font-bold tracking-[0.22em] text-muted-foreground tabular-nums">
              {area.num}
            </span>
            <span className="text-[11px] uppercase tracking-wider font-semibold text-muted-foreground/80">
              — {area.tag}
            </span>
          </div>

          {/* Claymorphic icon well with orbital halo on hover */}
          <div className="relative flex items-center justify-center">
            <div
              aria-hidden="true"
              className="absolute -inset-1.5 rounded-2xl border border-dashed opacity-0 group-hover:opacity-80 animate-slow-orbit transition-opacity duration-300 pointer-events-none"
              style={{ borderColor: area.accentColor }}
            />
            <div className={`clay-well w-11 h-11 rounded-xl flex items-center justify-center border border-border/60 ${area.badgeClass}`}>
              <Icon className="w-5 h-5 transition-transform duration-300 group-hover:scale-110" />
            </div>
          </div>
        </div>

        <h3 className="text-xl font-bold text-foreground mb-3 leading-snug group-hover:text-accent transition-colors">
          {area.title}
        </h3>

        <p className="text-sm sm:text-[15px] text-muted-foreground leading-relaxed" style={{ textAlign: "justify" }}>
          {area.description}
        </p>
      </div>

      {/* Neural pulse footer */}
      <div className="mt-6 pt-3.5 border-t border-border/60 flex items-center justify-between text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
        <span className="inline-flex items-center gap-2">
          <span
            className="w-2 h-2 rounded-full animate-pulse"
            style={{ backgroundColor: area.accentColor }}
          />
          Research Track
        </span>
        <span className="tabular-nums font-semibold">{area.num} / 06</span>
      </div>
    </article>
  );
};

const ResearchInterests = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="research" ref={ref} className="py-20 sm:py-24 bg-transparent relative overflow-hidden">
      <div className="aurora-bg" aria-hidden />
      <div className="max-w-7xl mx-auto px-5 sm:px-6 relative z-10">
        {/* Editorial header */}
        <div className={`max-w-3xl mb-12 sm:mb-14 ${isVisible ? "scroll-animate" : "opacity-0"}`}>
          <span className="eyebrow">Areas of Exploration</span>
          <h2 className="display-heading text-4xl sm:text-5xl md:text-6xl font-bold mt-5 tracking-tight">
            Researching Across Disciplines.
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground mt-4 leading-relaxed max-w-2xl" style={{ textAlign: "justify" }}>
            My technical interests are centred around building intelligent systems that combine machine
            learning, deep learning, perception, reasoning, and real-world interaction.
          </p>
          <div className="section-rule mt-8 max-w-md" />
        </div>

        {/* 01–06 Claymorphic Glass Cards Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {areas.map((area, idx) => (
            <InterestCard key={area.num} area={area} index={idx} isVisible={isVisible} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ResearchInterests;
