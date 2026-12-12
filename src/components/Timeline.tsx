import { useState } from "react";
import { Award, Briefcase, ExternalLink, FileCheck2, GraduationCap, Maximize2, Users } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { useTiltCard } from "@/hooks/useTiltCard";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

interface CertificateAttachment {
  title: string;
  subtitle: string;
  previewImage: string;
  originalUrl: string;
  isPdf?: boolean;
  meta: string;
}

interface TimelineItem {
  date: string;
  title: string;
  company: string;
  subOrg?: string;
  period: string;
  summary: string;
  highlightsTitle?: string;
  highlights?: string[];
  tech: string[];
  logos?: { src: string; alt: string }[];
  type: "education" | "work" | "training" | "leadership";
  badge?: string;
  certificate?: CertificateAttachment;
}

const safeUrl = (path: string) => encodeURI(path).replace(/\(/g, "%28").replace(/\)/g, "%29");

const timelineData: TimelineItem[] = [
  {
    date: "2023 – 2026",
    period: "Aug 2023 – Jun 2026",
    title: "Diploma in Computer Science Engineering",
    company: "Thapar Polytechnic College",
    subOrg: "Patiala, Punjab",
    type: "education",
    summary:
      "Built strong foundations in Python programming, data structures, algorithms, databases, and software development — setting the stage for advanced AI systems engineering.",
    tech: ["Python", "DSA", "Core CS", "Software Development", "C++"],
    logos: [{ src: "/tpc_logo.png", alt: "Thapar Polytechnic College Logo" }],
  },
  {
    date: "JUN 2025 – AUG 2025",
    period: "Jun 2025 – Aug 2025 · 6 Weeks",
    title: "Summer Trainee — Python, AI/ML & Cybersecurity",
    company: "Thapar Polytechnic College",
    subOrg: "Department of Computer Science & Engineering · Patiala",
    type: "training",
    badge: "Cert #1256",
    summary:
      "Completed six-week intensive summer training on 'Python Powered Projects: From AI to Arcade' through practical engineering labs, model implementation workshops, and mini-projects.",
    tech: ["Python", "Machine Learning", "Cybersecurity", "Hands-on Labs"],
    logos: [{ src: "/tpc_logo.png", alt: "Thapar Polytechnic College Logo" }],
    certificate: {
      title: "Summer Training Certificate — Thapar Polytechnic College",
      subtitle: "Sr. No. TPC/CSED/ST/1256 · Python Powered Projects: From AI to Arcade",
      previewImage: "/certificates/tpc summer training.jpg",
      originalUrl: "/certificates/tpc summer training.jpg",
      meta: "6 Weeks · 21 June 2025 to 1 August 2025",
    },
  },
  {
    date: "JAN 2026 – JUL 2026",
    period: "Jan 2026 – Jul 2026 · 26 Weeks",
    title: "AI/ML Developer & Research Intern",
    company: "IIT Ropar × NIELIT Ropar",
    subOrg: "Applied AI & ML R&D Internship · Ropar, Punjab",
    type: "work",
    badge: "Grade S · 90/100",
    summary:
      "Worked on applied artificial intelligence and machine learning initiatives in a research and development environment across computer vision, healthcare applications, deep learning, image processing, gesture recognition, and intelligent software systems.",
    highlightsTitle: "Areas of contribution",
    highlights: [
      "Developed and experimented with machine learning and deep learning models.",
      "Worked on computer vision and image-processing pipelines.",
      "Explored healthcare-focused AI applications.",
      "Implemented model integration into functional software applications.",
      "Contributed to AI-driven system development and experimentation.",
      "Worked across development, testing, evaluation, and deployment workflows.",
    ],
    tech: ["Python", "Machine Learning", "Deep Learning", "Computer Vision", "TensorFlow", "PyTorch", "OpenCV"],
    logos: [
      { src: "/iit_logo.png", alt: "IIT Ropar Logo" },
      { src: "/nielit_logo.png", alt: "NIELIT Logo" },
    ],
    certificate: {
      title: "IIT Ropar × NIELIT Industrial AI/ML Certificate",
      subtitle: "Certificate No. 20324 · Roll No. PJ153/4 · Grade S (90/100) · Project: ChromaCrystal UHD",
      previewImage: "/certificates/iit-certificate.jpg",
      originalUrl: "/certificates/iit certificate.pdf",
      isPdf: true,
      meta: "26 Weeks Duration · 05.01.2026 to 04.07.2026",
    },
  },
  {
    date: "JUL 2026 – JUN 2029",
    period: "Jul 2026 – Jun 2029",
    title: "B.E. — Data Science & Artificial Intelligence",
    company: "Thapar Institute of Engineering & Technology",
    subOrg: "Patiala, Punjab",
    type: "education",
    summary:
      "Pursuing undergraduate coursework in deep learning, statistical modeling, and scalable AI engineering — focused on production-grade intelligent systems at TIET.",
    tech: ["Deep Learning", "Data Science", "AI Systems", "Software Engineering", "Research"],
    logos: [{ src: "/tiet_logo.png", alt: "TIET Logo" }],
  },
  {
    date: "PRESENT",
    period: "2026 – Present",
    title: "General Secretary",
    company: "CODE METRICS Research Society",
    subOrg: "Thapar Institute of Engineering & Technology, operating under CSED and DORSP.",
    type: "leadership",
    badge: "4 Departments · TICSR",
    summary:
      "As General Secretary, I oversee society operations, coordinate across 4 departments (Research, Tech, Marketing & PR, Media & Design), and drive initiatives that bridge academic research with real-world innovation.",
    highlightsTitle: "Key responsibilities & highlights",
    highlights: [
      "Spearheading society strategy, team coordination, and event execution",
      "Collaborating with faculty leadership including Dr. Prashant Singh Rana (President, Associate Professor & Associate Head, CSED) and Ishan Jindal Sir",
      "Working closely with VP Himanshu Gautam and department heads to build a research-driven student ecosystem",
      "Contributing to TICSR (Thapar International Conference for Student Research) — an international hybrid conference where Code Metrics serves as the main student lead collaborator",
    ],
    tech: [
      "Leadership",
      "Research Skills",
      "Research and Development (R&D)",
      "Team Leadership",
      "Team Building",
    ],
    logos: [
      { src: "/codemetrics-logo.webp", alt: "Code Metrics Research Society Logo" },
      { src: "/tiet_logo.png", alt: "TIET Logo" },
    ],
  },
];

const typeColors: Record<TimelineItem["type"], string> = {
  leadership: "bg-indigo-500",
  work: "bg-emerald-500",
  training: "bg-amber-500",
  education: "bg-blue-500",
};

const typeRingGlow: Record<TimelineItem["type"], string> = {
  leadership: "rgba(99, 102, 241, 0.55)",
  work: "rgba(16, 185, 129, 0.55)",
  training: "rgba(245, 158, 11, 0.55)",
  education: "rgba(59, 130, 246, 0.55)",
};

const typeLabel: Record<TimelineItem["type"], string> = {
  leadership: "Leadership",
  work: "Experience",
  training: "Training",
  education: "Education",
};

const typeIcon: Record<TimelineItem["type"], typeof Briefcase> = {
  leadership: Users,
  work: Briefcase,
  training: Award,
  education: GraduationCap,
};

const TiltCard = ({
  item,
  revealed,
  onOpenCertificate,
}: {
  item: TimelineItem;
  revealed: boolean;
  onOpenCertificate: (cert: CertificateAttachment) => void;
}) => {
  const { cardRef, spotRef, onMouseMove, onMouseLeave } = useTiltCard(6);
  const TypeIcon = typeIcon[item.type];

  return (
    <div
      ref={cardRef}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      onClick={(e) => {
        const rect = cardRef.current?.getBoundingClientRect();
        if (!rect || !cardRef.current) return;
        const ripple = document.createElement("div");
        ripple.className = "card-ripple-effect";
        ripple.style.left = `${e.clientX - rect.left}px`;
        ripple.style.top = `${e.clientY - rect.top}px`;
        cardRef.current.appendChild(ripple);
        setTimeout(() => ripple.remove(), 650);
      }}
      className={`glass-card group h-full p-4 sm:p-5 rounded-2xl relative overflow-hidden flex flex-col justify-between foil-sweep
        transition-all duration-300 ease-out will-change-transform
        ${revealed ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-4 scale-95"}`}
    >
      <div className="card-spotlight" ref={spotRef} />

      <div>
        {/* Category Header */}
        <div className="flex flex-wrap items-center justify-between gap-1.5 mb-3">
          <div className="flex items-center gap-1.5 min-w-0">
            <span className={`w-2 h-2 rounded-full ${typeColors[item.type]} flex-shrink-0`} />
            <span className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground font-semibold inline-flex items-center gap-1 whitespace-nowrap">
              <TypeIcon className="w-3 h-3 flex-shrink-0" />
              {typeLabel[item.type]}
            </span>
          </div>
          {item.badge && (
            <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-accent/10 text-accent border border-accent/20 whitespace-nowrap">
              {item.badge}
            </span>
          )}
        </div>

        {/* Date, Role & Company */}
        <p className="text-xs text-muted-foreground mb-1 font-medium tabular-nums">{item.period}</p>
        <h3 className="text-base sm:text-lg font-bold mb-1 text-foreground leading-snug">{item.title}</h3>
        <p className="text-sm font-semibold text-foreground/85">{item.company}</p>
        {item.subOrg && (
          <p className="text-xs text-muted-foreground mt-0.5 leading-snug">{item.subOrg}</p>
        )}

        {/* Institutional Logos */}
        {item.logos && item.logos.length > 0 && (
          <div className="mt-3 mb-3 flex flex-wrap items-center gap-2">
            {item.logos.map((logo) => (
              <div
                key={logo.src}
                className="clay-well w-9 h-9 rounded-lg border border-border/70 p-1 flex items-center justify-center"
              >
                <img
                  src={logo.src}
                  alt={logo.alt}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-contain"
                />
              </div>
            ))}
          </div>
        )}

        {/* Summary */}
        <p className="text-xs sm:text-[13px] text-muted-foreground leading-relaxed mt-2 text-left">
          {item.summary}
        </p>

        {/* Detailed Contributions / Highlights */}
        {item.highlights && item.highlights.length > 0 && (
          <div className="mt-3 pt-2.5 border-t border-border/50 space-y-1.5">
            {item.highlightsTitle && (
              <p className="text-[10px] uppercase tracking-[0.18em] font-semibold text-foreground/80">
                {item.highlightsTitle}
              </p>
            )}
            <ul className="space-y-1">
              {item.highlights.map((bullet, idx) => (
                <li key={idx} className="flex items-start gap-1.5 text-[11.5px] sm:text-xs text-muted-foreground leading-snug">
                  <span className={`w-1.5 h-1.5 rounded-full ${typeColors[item.type]} mt-1.5 flex-shrink-0`} />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <div className="mt-4 space-y-3">
        {/* Clickable Certificate Attachment */}
        {item.certificate && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onOpenCertificate(item.certificate!);
            }}
            className="w-full group/cert flex items-center justify-between gap-2.5 p-2 rounded-xl border border-accent/25 bg-accent/8 hover:bg-accent/15 text-left transition-all cursor-pointer"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <img
                src={safeUrl(item.certificate.previewImage)}
                alt={item.certificate.title}
                loading="lazy"
                decoding="async"
                className="w-10 h-8 rounded-md object-cover border border-border flex-shrink-0"
              />
              <div className="min-w-0">
                <p className="text-xs font-bold text-foreground truncate flex items-center gap-1">
                  <FileCheck2 className="w-3.5 h-3.5 text-accent flex-shrink-0" />
                  <span>View Certificate</span>
                </p>
                <p className="text-[10px] text-muted-foreground truncate">{item.certificate.meta}</p>
              </div>
            </div>
            <Maximize2 className="w-3.5 h-3.5 text-accent flex-shrink-0 transition-transform group-hover/cert:scale-110" />
          </button>
        )}

        {/* Skills / Tech Badges */}
        <div className="flex flex-wrap gap-1.5">
          {item.tech.map((tag) => (
            <span
              key={tag}
              className="tech-chip inline-flex items-center px-2 py-0.5 rounded-full text-[11px] bg-secondary/85 text-foreground font-medium border border-border/60 hover:border-accent/40"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

const TimelineItemDesktop = ({
  item,
  index,
  total,
  onOpenCertificate,
}: {
  item: TimelineItem;
  index: number;
  total: number;
  onOpenCertificate: (cert: CertificateAttachment) => void;
}) => {
  const { ref, isVisible } = useScrollAnimation();
  const reverseIdx = total - 1 - index;
  // Snappy instant-feel right-to-left stagger (max ~180ms total instead of 1400ms lag)
  const delayMs = reverseIdx * 45;

  return (
    <div className="flex-1 flex flex-col items-stretch group relative min-w-0">
      {/* Node Dot & Connector Stem riding the horizontal Arc */}
      <div className="absolute top-[-10px] left-1/2 -translate-x-1/2 flex flex-col items-center z-10 pointer-events-none">
        <div
          className={`w-4 h-4 rounded-full border-2 transition-all duration-300 bg-background ${
            isVisible
              ? `${typeColors[item.type]} border-white/60 dark:border-white/40 scale-110 group-hover:scale-125`
              : "border-border scale-75 opacity-60"
          }`}
          style={{
            transitionDelay: `${delayMs}ms`,
            boxShadow: isVisible ? `0 0 14px ${typeRingGlow[item.type]}` : undefined,
          }}
        />
        <div
          className={`h-6 w-px transition-all duration-300 bg-gradient-to-b ${
            isVisible ? "from-accent/50 to-transparent" : "from-border to-transparent opacity-0"
          }`}
          style={{ transitionDelay: `${delayMs}ms` }}
        />
      </div>

      <div
        ref={ref}
        className="w-full flex-1 pt-7 transition-all duration-300 ease-out"
        style={{
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? "translateY(0)" : "translateY(14px)",
          transitionDelay: `${delayMs}ms`,
        }}
      >
        <TiltCard item={item} revealed={isVisible} onOpenCertificate={onOpenCertificate} />
      </div>
    </div>
  );
};

const TimelineItemMobile = ({
  item,
  onOpenCertificate,
}: {
  item: TimelineItem;
  onOpenCertificate: (cert: CertificateAttachment) => void;
}) => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <div ref={ref} className="relative">
      <div className="absolute -left-[25px] top-4 z-10">
        <div
          className={`w-3.5 h-3.5 rounded-full border-2 transition-all duration-300 ${
            isVisible
              ? `${typeColors[item.type]} border-white/60 shadow-lg scale-110`
              : "bg-background border-border scale-75 opacity-60"
          }`}
          style={{
            boxShadow: isVisible ? `0 0 12px ${typeRingGlow[item.type]}` : undefined,
          }}
        />
      </div>
      <div
        className="ml-3 transition-all duration-300 ease-out"
        style={{
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? "translateY(0)" : "translateY(12px)",
        }}
      >
        <TiltCard item={item} revealed={isVisible} onOpenCertificate={onOpenCertificate} />
      </div>
    </div>
  );
};

const Timeline = () => {
  const { ref: titleRef, isVisible: titleVisible } = useScrollAnimation();
  const { ref: trackRef, isVisible: trackVisible } = useScrollAnimation();
  const [activeCertificate, setActiveCertificate] = useState<CertificateAttachment | null>(null);
  const total = timelineData.length;

  return (
    <section className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8 relative overflow-hidden" id="timeline">
      <div className="aurora-bg" aria-hidden />
      <div className="max-w-[96rem] mx-auto relative z-10">
        <div
          ref={titleRef}
          className={`${titleVisible ? "scroll-animate" : "opacity-0"} text-center mb-14 lg:mb-20`}
        >
          <span className="eyebrow justify-center">The Journey</span>
          <h2 className="display-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mt-4">
            Tracing the Arc
          </h2>
          <p className="text-muted-foreground mt-4 max-w-xl mx-auto text-sm sm:text-base">
            From foundations to frontier — revealed right to left, the way the story was built.
          </p>
        </div>

        {/* Desktop Right-to-Left Architectural Horizontal Arc */}
        <div className="hidden xl:block relative mt-8">
          <div className="absolute top-6 left-0 right-0 h-px bg-border" />

          <div
            ref={trackRef}
            className="absolute top-6 left-0 right-0 h-[2px] bg-gradient-to-l from-indigo-500 via-accent to-emerald-500 transition-transform duration-500 ease-out origin-right"
            style={{
              transform: `scaleX(${trackVisible ? 1 : 0})`,
              willChange: "transform",
              boxShadow: "0 0 12px hsl(var(--accent) / 0.55)",
            }}
          />

          <div className="grid grid-cols-5 items-stretch pt-4 gap-3.5 relative z-10">
            {[...timelineData].reverse().map((item, index) => (
              <TimelineItemDesktop
                key={`${item.title}-${item.date}`}
                item={item}
                index={index}
                total={total}
                onOpenCertificate={setActiveCertificate}
              />
            ))}
          </div>
        </div>

        {/* Mobile & Tablet Vertical Tracing the Arc Spine */}
        <div className="xl:hidden relative pl-7 sm:pl-8 mt-6">
          <div className="absolute left-3.5 top-0 bottom-0 w-px bg-border" />
          <div
            className="absolute left-3.5 top-0 w-[2px] bg-gradient-to-b from-indigo-500 via-accent to-emerald-500 transition-transform duration-500 ease-out origin-top"
            style={{
              height: "100%",
              transform: `scaleY(${trackVisible || titleVisible ? 1 : 0})`,
              willChange: "transform",
              boxShadow: "0 0 10px hsl(var(--accent) / 0.5)",
            }}
          />

          <div className="space-y-8">
            {[...timelineData].reverse().map((item) => (
              <TimelineItemMobile
                key={`${item.title}-${item.date}`}
                item={item}
                onOpenCertificate={setActiveCertificate}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Expanded Certificate Lightbox Modal */}
      <Dialog open={Boolean(activeCertificate)} onOpenChange={(open) => !open && setActiveCertificate(null)}>
        <DialogContent className="max-w-4xl w-[94vw] max-h-[92vh] overflow-y-auto p-4 sm:p-6 bg-card border border-border rounded-3xl">
          {activeCertificate && (
            <>
              <DialogHeader className="pr-8 text-left">
                <DialogTitle className="text-lg sm:text-2xl font-bold text-foreground">
                  {activeCertificate.title}
                </DialogTitle>
                <p className="text-xs sm:text-sm text-muted-foreground mt-1">
                  {activeCertificate.subtitle}
                </p>
                <p className="text-xs text-accent font-semibold mt-1">{activeCertificate.meta}</p>
              </DialogHeader>

              <div className="mt-3 rounded-2xl overflow-hidden border border-border bg-secondary/40 flex items-center justify-center p-2 sm:p-4">
                <img
                  src={safeUrl(activeCertificate.previewImage)}
                  alt={activeCertificate.title}
                  className="max-h-[64vh] w-auto object-contain rounded-xl shadow-lg"
                />
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs text-muted-foreground">
                  Official verified academic &amp; industrial training credential
                </span>
                <a href={safeUrl(activeCertificate.originalUrl)} target="_blank" rel="noopener noreferrer">
                  <Button size="sm" className="rounded-full gap-2 px-5 font-semibold">
                    <ExternalLink className="w-3.5 h-3.5" />
                    {activeCertificate.isPdf ? "Open Original PDF" : "Open Full Resolution"}
                  </Button>
                </a>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default Timeline;
