import { useState } from "react";
import { Award, ExternalLink, FileCheck2, Briefcase, GraduationCap, Users } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

interface CertificateAttachment {
  title: string;
  subtitle: string;
  previewImage: string;
  originalUrl: string;
  isPdf?: boolean;
  credentialMeta?: string;
}

interface TimelineItem {
  date: string;
  title: string;
  company: string;
  subOrg?: string;
  period: string;
  type: "leadership" | "work" | "education" | "training";
  badge?: string;
  summary: string;
  highlightsTitle?: string;
  highlights?: string[];
  tech: string[];
  logos: { src: string; alt: string }[];
  certificate?: CertificateAttachment;
}

const timelineData: TimelineItem[] = [
  {
    date: "PRESENT",
    period: "2026 – Present",
    title: "General Secretary",
    company: "CODE METRICS Research Society",
    subOrg: "Thapar Institute of Engineering & Technology (TIET) · Operating under CSED & DORSP",
    type: "leadership",
    badge: "Student Research Leadership",
    summary:
      "Thapar Institute of Engineering & Technology, operating under CSED and DORSP. As General Secretary, I oversee society operations, coordinate across 4 departments (Research, Tech, Marketing & PR, Media & Design), and drive initiatives that bridge academic research with real-world innovation.",
    highlightsTitle: "Key Responsibilities & Highlights",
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
  {
    date: "JAN 2026 – JUL 2026",
    period: "Jan 2026 – Jul 2026 · 26 Weeks",
    title: "AI/ML Developer & Research Intern",
    company: "IIT Ropar × NIELIT Ropar",
    subOrg: "Applied AI & Machine Learning Research Internship · Ropar, Punjab",
    type: "work",
    badge: "Grade S (90/100)",
    summary:
      "Worked on applied artificial intelligence and machine learning initiatives in a research and development environment. My work involved exploring and implementing AI-based solutions across computer vision, healthcare applications, deep learning, image processing, gesture recognition, and intelligent software systems.",
    highlightsTitle: "Areas of Contribution",
    highlights: [
      "Developed and experimented with machine learning and deep learning models.",
      "Worked on computer vision and image-processing pipelines.",
      "Explored healthcare-focused AI applications.",
      "Implemented model integration into functional software applications.",
      "Contributed to AI-driven system development and experimentation.",
      "Worked across development, testing, evaluation, and deployment workflows.",
    ],
    tech: [
      "Python",
      "Machine Learning",
      "Deep Learning",
      "Computer Vision",
      "TensorFlow",
      "PyTorch",
      "OpenCV",
    ],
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
      credentialMeta: "26 Weeks Duration · 05.01.2026 to 04.07.2026",
    },
  },
  {
    date: "JUL 2026 – JUN 2029",
    period: "Jul 2026 – Jun 2029",
    title: "B.E. — Data Science & Artificial Intelligence",
    company: "Thapar Institute of Engineering & Technology (TIET)",
    subOrg: "Patiala, Punjab",
    type: "education",
    summary:
      "Pursuing undergraduate studies in Data Science and Artificial Intelligence, focusing on deep learning architectures, statistical modeling, research methodology, and production-scale AI engineering.",
    tech: ["Deep Learning", "Data Science", "AI Systems", "Software Engineering", "Research"],
    logos: [{ src: "/tiet_logo.png", alt: "TIET Logo" }],
  },
  {
    date: "JUN 2025 – AUG 2025",
    period: "Jun 2025 – Aug 2025 · 6 Weeks",
    title: "Summer Trainee — Python, AI/ML & Cybersecurity",
    company: "Thapar Polytechnic College",
    subOrg: "Department of Computer Science & Engineering · Patiala",
    type: "training",
    badge: "Sr. No. TPC/CSED/ST/1256",
    summary:
      "Completed six-week intensive summer training on 'Python Powered Projects: From AI to Arcade' — building applied Python, AI/ML, and cybersecurity workflows through hands-on engineering labs and mini-projects.",
    tech: ["Python", "Machine Learning", "Cybersecurity", "Applied Projects"],
    logos: [{ src: "/tpc_logo.png", alt: "Thapar Polytechnic College Logo" }],
    certificate: {
      title: "Summer Training Certificate — Thapar Polytechnic College",
      subtitle: "Sr. No. TPC/CSED/ST/1256 · Python Powered Projects: From AI to Arcade",
      previewImage: "/certificates/tpc summer training.jpg",
      originalUrl: "/certificates/tpc summer training.jpg",
      credentialMeta: "6 Weeks · 21 June 2025 to 1 August 2025",
    },
  },
  {
    date: "AUG 2023 – JUN 2026",
    period: "Aug 2023 – Jun 2026",
    title: "Diploma in Computer Science Engineering",
    company: "Thapar Polytechnic College",
    subOrg: "Patiala, Punjab",
    type: "education",
    summary:
      "Built strong foundations in Python programming, data structures, algorithms, databases, and full-stack software development — laying the groundwork for advanced AI systems research and deployment.",
    tech: ["Python", "DSA", "Core CS", "Software Development", "C++"],
    logos: [{ src: "/tpc_logo.png", alt: "Thapar Polytechnic College Logo" }],
  },
];

const typeMeta: Record<
  TimelineItem["type"],
  { label: string; dotClass: string; badgeClass: string; icon: typeof Briefcase }
> = {
  leadership: {
    label: "Leadership",
    dotClass: "bg-indigo-600 dark:bg-indigo-400",
    badgeClass: "bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 border-indigo-500/25",
    icon: Users,
  },
  work: {
    label: "Experience",
    dotClass: "bg-emerald-600 dark:bg-emerald-400",
    badgeClass: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/25",
    icon: Briefcase,
  },
  training: {
    label: "Training",
    dotClass: "bg-amber-600 dark:bg-amber-400",
    badgeClass: "bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/25",
    icon: Award,
  },
  education: {
    label: "Education",
    dotClass: "bg-blue-600 dark:bg-blue-400",
    badgeClass: "bg-blue-500/10 text-blue-700 dark:text-blue-300 border-blue-500/25",
    icon: GraduationCap,
  },
};

const safeUrl = (path: string) => encodeURI(path).replace(/\(/g, "%28").replace(/\)/g, "%29");

const Timeline = () => {
  const { ref, isVisible } = useScrollAnimation();
  const [activeCertificate, setActiveCertificate] = useState<CertificateAttachment | null>(null);

  return (
    <section id="timeline" ref={ref} className="py-16 sm:py-24 relative">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mb-12 sm:mb-16">
          <span className="eyebrow">Experience &amp; Education</span>
          <h2 className="display-heading text-3xl sm:text-5xl font-extrabold mt-4 tracking-tight">
            Tracing the Arc.
          </h2>
          <p className="text-muted-foreground text-base sm:text-lg mt-3 leading-relaxed">
            Academic foundations, research internships, and leadership roles driving real-world AI systems.
          </p>
        </div>

        {/* Vertical Architectural Timeline (Instant reveal on scroll — zero artificial lag) */}
        <div className="relative pl-6 sm:pl-10 space-y-6 sm:space-y-8">
          {/* Vertical Spine */}
          <div
            aria-hidden="true"
            className="absolute left-2 sm:left-3.5 top-2 bottom-2 w-px bg-gradient-to-b from-accent/60 via-border to-transparent"
          />

          {timelineData.map((item) => {
            const meta = typeMeta[item.type];
            const TypeIcon = meta.icon;

            return (
              <div
                key={`${item.title}-${item.date}`}
                className={`relative transition-opacity duration-300 ${
                  isVisible ? "opacity-100" : "opacity-95"
                }`}
              >
                {/* Node dot on spine */}
                <span
                  aria-hidden="true"
                  className={`absolute -left-[22px] sm:-left-[30px] top-7 w-3.5 h-3.5 rounded-full ring-4 ring-background ${meta.dotClass}`}
                />

                <article className="surface-card rounded-2xl sm:rounded-3xl p-5 sm:p-7">
                  {/* Top Metadata Header */}
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-4">
                    <div className="flex items-start gap-3.5 sm:gap-4">
                      {/* Institution Logos */}
                      <div className="flex items-center -space-x-2 flex-shrink-0 pt-0.5">
                        {item.logos.map((logo) => (
                          <div
                            key={logo.src}
                            className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-white border border-border/80 shadow-xs p-1.5 flex items-center justify-center overflow-hidden"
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

                      <div>
                        <div className="flex flex-wrap items-center gap-2 mb-1.5">
                          <span
                            className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${meta.badgeClass}`}
                          >
                            <TypeIcon className="w-3 h-3" />
                            {meta.label}
                          </span>
                          <span className="text-xs font-mono font-medium text-muted-foreground tabular-nums">
                            {item.period}
                          </span>
                          {item.badge && (
                            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-secondary text-foreground border border-border">
                              {item.badge}
                            </span>
                          )}
                        </div>

                        <h3 className="text-xl sm:text-2xl font-bold text-foreground leading-snug">
                          {item.title}
                        </h3>
                        <p className="text-sm sm:text-base font-semibold text-accent mt-0.5">
                          {item.company}
                        </p>
                        {item.subOrg && (
                          <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
                            {item.subOrg}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Certificate Action Button */}
                    {item.certificate && (
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => setActiveCertificate(item.certificate!)}
                        className="rounded-full gap-2 px-4 py-2 text-xs font-semibold border-accent/35 bg-accent/8 hover:bg-accent hover:text-accent-foreground text-accent transition-all self-start flex-shrink-0"
                      >
                        <FileCheck2 className="w-3.5 h-3.5" />
                        View Certificate
                      </Button>
                    )}
                  </div>

                  {/* Summary */}
                  <p className="text-sm sm:text-[15px] text-muted-foreground leading-relaxed">
                    {item.summary}
                  </p>

                  {/* Structured Bullets */}
                  {item.highlights && item.highlights.length > 0 && (
                    <div className="mt-4 pt-4 border-t border-border/70">
                      {item.highlightsTitle && (
                        <h4 className="text-xs uppercase tracking-[0.16em] font-bold text-foreground mb-2.5">
                          {item.highlightsTitle}
                        </h4>
                      )}
                      <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2">
                        {item.highlights.map((bullet) => (
                          <li
                            key={bullet}
                            className="flex items-start gap-2.5 text-xs sm:text-sm text-muted-foreground leading-relaxed"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 flex-shrink-0" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Skills / Domains */}
                  <div className="mt-4 pt-4 border-t border-border/60 flex flex-wrap gap-1.5 sm:gap-2">
                    {item.tech.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-lg text-xs font-medium bg-secondary/75 text-foreground border border-border/80"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              </div>
            );
          })}
        </div>
      </div>

      {/* Expanded Certificate Lightbox Modal */}
      <Dialog open={Boolean(activeCertificate)} onOpenChange={(open) => !open && setActiveCertificate(null)}>
        <DialogContent className="max-w-4xl w-[94vw] max-h-[92vh] overflow-y-auto p-4 sm:p-6 bg-card border border-border rounded-2xl">
          {activeCertificate && (
            <>
              <DialogHeader className="pr-8 text-left">
                <DialogTitle className="text-lg sm:text-xl font-bold text-foreground">
                  {activeCertificate.title}
                </DialogTitle>
                <p className="text-xs sm:text-sm text-muted-foreground mt-1">
                  {activeCertificate.subtitle}
                </p>
                {activeCertificate.credentialMeta && (
                  <p className="text-xs font-mono text-accent mt-1">
                    {activeCertificate.credentialMeta}
                  </p>
                )}
              </DialogHeader>

              <div className="mt-3 rounded-xl overflow-hidden border border-border bg-secondary/40 flex items-center justify-center p-2">
                <img
                  src={safeUrl(activeCertificate.previewImage)}
                  alt={activeCertificate.title}
                  className="max-h-[65vh] w-auto object-contain rounded-lg"
                />
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs text-muted-foreground">
                  Verified academic &amp; industrial training credential
                </span>
                <a
                  href={safeUrl(activeCertificate.originalUrl)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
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
