import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const About = () => {
  const { ref: aboutRef, isVisible: aboutVisible } = useScrollAnimation();

  const stats = [
    { value: "1+", label: "Years Experience" },
    { value: "12+", label: "Systems Shipped" },
    { value: "6 Mo", label: "IIT Ropar Internship" },
    { value: "500+", label: "Community Impact" },
  ];

  const skillGroups = [
    {
      title: "Languages",
      items: ["Python (Expert)", "HTML/CSS/JS", "TypeScript", "Java (Intermediate)", "SQL"],
    },
    {
      title: "ML / DL & GenAI",
      items: [
        "PyTorch",
        "TensorFlow",
        "Keras",
        "Scikit-learn",
        "XGBoost",
        "OpenCV",
        "MediaPipe",
        "LLM Fine-Tuning",
        "PEFT / LoRA",
        "RAG Pipelines",
        "ReAct Agents",
      ],
    },
    {
      title: "Architectures & Data",
      items: [
        "CNNs",
        "EfficientNet",
        "MobileNetV2",
        "LSTM / BiLSTM",
        "Transformers",
        "GANs",
        "GradCAM (XAI)",
        "Pandas",
        "NumPy",
        "Matplotlib",
      ],
    },
    {
      title: "Full-Stack & Deployment",
      items: [
        "FastAPI",
        "Flask",
        "Next.js 15",
        "React",
        "PostgreSQL",
        "Prisma",
        "MongoDB",
        "Docker",
        "Hugging Face Spaces",
        "Google Cloud",
        "Vercel",
        "Render",
      ],
    },
  ];

  return (
    <section id="about" ref={aboutRef} className="py-16 sm:py-24 relative">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 relative z-10">
        {/* Header */}
        <div className={`mb-10 sm:mb-14 ${aboutVisible ? "scroll-animate" : "opacity-0"}`}>
          <span className="eyebrow">About Me</span>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mt-4">
            <h2 className="display-heading text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight">
              Bhavya Kansal
            </h2>
            <div className="flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-card border border-border text-xs font-semibold text-foreground shadow-xs">
                <img
                  src="/tiet_logo.png"
                  alt="TIET Logo"
                  loading="lazy"
                  className="w-4 h-4 object-contain"
                />
                B.E. DS&amp;AI · TIET Patiala
              </div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-card border border-border text-xs font-semibold text-foreground shadow-xs">
                <img
                  src="/multimodex-logo.png"
                  alt="MultiModex AI"
                  loading="lazy"
                  className="w-4 h-4 rounded-sm object-cover"
                />
                Founder · MultiModex AI
              </div>
            </div>
          </div>
          <div className="section-rule mt-6" />
        </div>

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left — Bio */}
          <div className={`lg:col-span-6 space-y-6 ${aboutVisible ? "scroll-animate scroll-animate-delay-1" : "opacity-0"}`}>
            <div className="space-y-4 text-[15px] sm:text-base text-muted-foreground leading-relaxed">
              <p>
                I'm an undergraduate student pursuing a{" "}
                <span className="text-foreground font-semibold">
                  Bachelor of Engineering in Data Science and Artificial Intelligence
                </span>{" "}
                at Thapar Institute of Engineering and Technology, Patiala.
              </p>
              <p>
                My journey in technology has been driven by a consistent interest: understanding how
                intelligent systems work and figuring out how to make them useful beyond experimentation.
              </p>
              <p>
                I previously completed a{" "}
                <span className="text-foreground font-semibold">
                  six-month AI/ML Developer and Research Internship at IIT Ropar in collaboration with NIELIT Ropar
                </span>
                , where I worked on applied AI projects involving computer vision, healthcare applications,
                classification, image restoration, gesture recognition, and intelligent systems.
              </p>
              <p>
                Today, my interests span{" "}
                <span className="text-foreground font-semibold">
                  Generative AI, Large Language Models, agentic frameworks, multimodal intelligence,
                  explainable AI, and robotics
                </span>.
              </p>
              <p>
                Alongside academics and research, I founded{" "}
                <span className="text-foreground font-semibold">MultiModex AI</span>, an initiative focused on
                building intelligent AI-powered products. I also serve as the{" "}
                <span className="text-foreground font-semibold">
                  General Secretary of Code Metrics Research Society at TIET
                </span>
                , contributing to technical initiatives and the student developer ecosystem.
              </p>
              <p className="text-foreground font-medium">
                I enjoy working at the intersection of research, engineering, and product development — where
                ideas become systems people can actually use.
              </p>
            </div>

            {/* Stat tiles */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              {stats.map((s) => (
                <div key={s.label} className="stat-tile text-center p-4 rounded-2xl">
                  <p className="text-2xl sm:text-3xl font-extrabold text-foreground tabular-nums">{s.value}</p>
                  <p className="text-[11px] text-muted-foreground mt-1 font-medium">{s.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right — Tech Arsenal */}
          <div
            className={`lg:col-span-6 surface-card rounded-3xl p-6 sm:p-8 ${
              aboutVisible ? "scroll-animate scroll-animate-delay-2" : "opacity-0"
            }`}
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-foreground">Technical Arsenal</h3>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Core languages, ML frameworks &amp; production infrastructure
                </p>
              </div>
              <span className="px-2.5 py-1 rounded-full text-[11px] font-mono font-semibold bg-accent/10 text-accent border border-accent/20">
                Full-Stack AI
              </span>
            </div>

            <div className="space-y-5">
              {skillGroups.map((group) => (
                <div key={group.title}>
                  <h4 className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground mb-2.5 font-bold">
                    {group.title}
                  </h4>
                  <div className="flex flex-wrap gap-1.5 sm:gap-2">
                    {group.items.map((skill) => (
                      <span
                        key={skill}
                        className="tech-chip px-3 py-1 bg-secondary/75 hover:bg-secondary text-foreground rounded-lg text-xs sm:text-[13px] font-medium border border-border/80 hover:border-accent/40"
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
