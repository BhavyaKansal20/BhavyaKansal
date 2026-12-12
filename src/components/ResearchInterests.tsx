import { BrainCircuit, HeartPulse, ScanEye, Bot, Workflow, ShieldCheck } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const ResearchInterests = () => {
  const { ref, isVisible } = useScrollAnimation();

  const areas = [
    {
      num: "01",
      title: "Generative AI & LLMs",
      description:
        "Exploring large language models, retrieval-augmented generation, multimodal models, model integration, prompt engineering, and agentic workflows.",
      icon: BrainCircuit,
      accent: "text-blue-600 dark:text-blue-400 bg-blue-500/10 border-blue-500/20",
    },
    {
      num: "02",
      title: "AI in Healthcare",
      description:
        "Developing and exploring machine learning approaches for medical imaging, disease-risk prediction, explainable AI, and intelligent healthcare applications.",
      icon: HeartPulse,
      accent: "text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
    },
    {
      num: "03",
      title: "Computer Vision & Deep Learning",
      description:
        "Working with visual recognition, image classification, facial analysis, image restoration, object perception, and deep neural network architectures.",
      icon: ScanEye,
      accent: "text-violet-600 dark:text-violet-400 bg-violet-500/10 border-violet-500/20",
    },
    {
      num: "04",
      title: "Robotics & Intelligent Systems",
      description:
        "Exploring robotic simulation, kinematics, motion planning, control systems, perception, and the intersection of AI with physical-world interaction.",
      icon: Bot,
      accent: "text-amber-600 dark:text-amber-400 bg-amber-500/10 border-amber-500/20",
    },
    {
      num: "05",
      title: "Agentic & Multimodal AI",
      description:
        "Interested in systems that combine multiple modalities, tools, models, and autonomous workflows to solve complex tasks.",
      icon: Workflow,
      accent: "text-cyan-600 dark:text-cyan-400 bg-cyan-500/10 border-cyan-500/20",
    },
    {
      num: "06",
      title: "Explainable & Responsible AI",
      description:
        "Exploring model interpretability, evaluation, uncertainty, transparency, and the responsible application of AI in sensitive domains.",
      icon: ShieldCheck,
      accent: "text-rose-600 dark:text-rose-400 bg-rose-500/10 border-rose-500/20",
    },
  ];

  return (
    <section id="research" ref={ref} className="py-16 sm:py-24 relative">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 relative z-10">
        {/* Header */}
        <div className={`max-w-3xl mb-12 sm:mb-14 ${isVisible ? "scroll-animate" : "opacity-0"}`}>
          <span className="eyebrow">Areas of Exploration</span>
          <h2 className="display-heading text-3xl sm:text-5xl font-extrabold mt-4 tracking-tight">
            Researching Across Disciplines.
          </h2>
          <p className="text-muted-foreground text-base sm:text-lg leading-relaxed mt-4">
            My technical interests are centred around building intelligent systems that combine machine
            learning, deep learning, perception, reasoning, and real-world interaction.
          </p>
        </div>

        {/* 01 - 06 Architectural Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {areas.map((area, idx) => {
            const Icon = area.icon;
            return (
              <div
                key={area.num}
                className={`surface-card rounded-2xl p-6 flex flex-col justify-between group ${
                  isVisible ? `scroll-animate scroll-animate-delay-${Math.min((idx % 3) + 1, 3)}` : "opacity-0"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <span className="font-mono text-xs font-bold tracking-widest text-muted-foreground">
                      {area.num}
                    </span>
                    <div className={`w-10 h-10 rounded-xl border flex items-center justify-center ${area.accent}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>
                  <h3 className="text-lg font-bold text-foreground mb-2.5 group-hover:text-accent transition-colors">
                    {area.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {area.description}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-border/60 flex items-center justify-between text-[11px] font-mono text-muted-foreground/80">
                  <span>RESEARCH &amp; TECHNICAL INTEREST</span>
                  <span>{area.num}/06</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ResearchInterests;
