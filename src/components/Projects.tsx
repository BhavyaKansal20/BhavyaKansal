import { useMemo, useState, useEffect, useRef, useCallback } from "react";
import { ExternalLink, Github, Star, ArrowUpRight } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { useTiltCard } from "@/hooks/useTiltCard";
import { projectsData, type Project } from "@/data/projects";
import ProjectDetailModal from "@/components/ProjectDetailModal";

type ProjectGroup = "All" | "Live Projects" | "Codes" | "ML/Datasets";

const filterGroups: ProjectGroup[] = ["All", "Live Projects", "Codes", "ML/Datasets"];

const projectAccents: Record<string, string> = {
  "healthy-ai": "#10b981",
  "chromacrystal-uhd": "#8b5cf6",
  "aagni-assistant": "#3b82f6",
  "deepfake-scanner": "#ef4444",
  "signlang-ai": "#06b6d4",
  "retinex-ai": "#f43f5e",
  "ml-house-price-prediction": "#f59e0b",
  "machine-learning": "#6366f1",
  "deep-learning": "#f97316",
  datasets: "#64748b",
  "immutable-doc-verify": "#a855f7",
  "neurolock-ai": "#ec4899",
};

const featuredKeys = new Set([
  "Healthy AI",
  "ChromaCrystal UHD",
  "Aagni AI",
  "SignLang AI",
  "DeepFake Scanner",
  "RetiNex AI",
]);

const preferredProjectOrder = [
  "healthy-ai",
  "chromacrystal-uhd",
  "aagni-assistant",
  "deepfake-scanner",
  "signlang-ai",
  "retinex-ai",
  "ml-house-price-prediction",
  "machine-learning",
  "deep-learning",
  "datasets",
  "immutable-doc-verify",
  "neurolock-ai",
];

function useStaggeredReveal(count: number) {
  const [visible, setVisible] = useState<Set<number>>(new Set());
  const observers = useRef<Map<number, IntersectionObserver>>(new Map());

  const setRef = useCallback(
    (index: number) => (el: HTMLElement | null) => {
      observers.current.get(index)?.disconnect();
      if (!el) return;
      if (typeof IntersectionObserver === "undefined") {
        setVisible((prev) => new Set(prev).add(index));
        return;
      }
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              setVisible((prev) => new Set(prev).add(index));
            }, Math.min(index, 5) * 55);
            obs.disconnect();
          }
        },
        { threshold: 0.05 }
      );
      obs.observe(el);
      observers.current.set(index, obs);
    },
    []
  );

  useEffect(() => {
    const map = observers.current;
    return () => {
      map.forEach((obs) => obs.disconnect());
    };
  }, []);

  useEffect(() => {
    setVisible(new Set());
  }, [count]);

  return { visible, setRef };
}

const ProjectCard = ({
  project,
  accent,
  isFeatured,
  isLive,
  isVisible,
  setCardRef,
  onSelect,
}: {
  project: Project;
  accent: string;
  isFeatured: boolean;
  isLive: boolean;
  isVisible: boolean;
  setCardRef: (el: HTMLElement | null) => void;
  onSelect: () => void;
}) => {
  const tilt = useTiltCard(5);
  const primaryMetric = project.metrics?.[0];

  const mergedRef = useCallback(
    (el: HTMLElement | null) => {
      tilt.cardRef.current = el as HTMLDivElement | null;
      setCardRef(el);
    },
    [setCardRef, tilt.cardRef]
  );

  return (
    <article
      ref={mergedRef}
      onClick={onSelect}
      onMouseMove={tilt.onMouseMove}
      onMouseLeave={tilt.onMouseLeave}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect();
        }
      }}
      className={`glass-card group relative rounded-3xl overflow-hidden cursor-pointer flex flex-col justify-between transition-all duration-300 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
      }`}
    >
      <div className="card-spotlight" ref={tilt.spotRef} />

      {/* Top Accent Beam & Hover Shimmer Sweep */}
      <div
        className="absolute inset-x-0 top-0 h-[2.5px] z-20 transition-opacity duration-300 opacity-75 group-hover:opacity-100"
        style={{
          background: `linear-gradient(90deg, transparent, ${accent}, transparent)`,
        }}
      />

      {/* Clean Unobstructed Image Showcase */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-900/90 border-b border-border/50">
        <img
          src={project.image}
          alt={`${project.title} preview`}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.05]"
        />

        {/* Subtle gradient behind top badges only for readability */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-black/50 to-transparent pointer-events-none"
        />

        <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 z-10 pointer-events-none">
          {isFeatured ? (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-black/65 backdrop-blur-md text-white border border-white/15">
              <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
              Featured
            </span>
          ) : (
            <span />
          )}

          {isLive && (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-emerald-600/90 backdrop-blur-md text-white shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-white" />
              </span>
              Live
            </span>
          )}
        </div>
      </div>

      {/* Structured Card Body */}
      <div className="p-5 sm:p-6 flex flex-col flex-1 justify-between gap-4">
        <div className="space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[10px] uppercase tracking-[0.22em] font-bold text-muted-foreground">
              {project.category}
            </span>
            {primaryMetric && (
              <span
                className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold border truncate max-w-[60%]"
                style={{
                  color: accent,
                  backgroundColor: `${accent}12`,
                  borderColor: `${accent}30`,
                }}
              >
                <span className="font-bold">{primaryMetric.value}</span>
                <span className="opacity-70">· {primaryMetric.label}</span>
              </span>
            )}
          </div>

          <h3 className="text-xl font-bold text-foreground group-hover:text-accent transition-colors leading-snug">
            {project.title}
          </h3>

          <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2">
            {project.description}
          </p>
        </div>

        {/* Clean Tech Chips & Action Row */}
        <div className="space-y-4">
          <div className="flex flex-wrap gap-1.5">
            {project.techStack.slice(0, 4).map((tech) => (
              <span
                key={tech}
                className="tech-chip inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium bg-secondary/80 text-foreground border border-border/70"
              >
                <span
                  className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                  style={{ backgroundColor: accent }}
                />
                {tech}
              </span>
            ))}
            {project.techStack.length > 4 && (
              <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-semibold bg-secondary/50 text-muted-foreground border border-border/60">
                +{project.techStack.length - 4}
              </span>
            )}
          </div>

          <div className="pt-3.5 border-t border-border/60 flex items-center gap-2">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-white px-3.5 py-2 rounded-full transition-all duration-200 hover:opacity-90 shadow-sm"
                style={{
                  background: accent,
                }}
              >
                <ExternalLink className="w-3.5 h-3.5" />
                Live Demo
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-foreground px-3.5 py-2 rounded-full border border-border bg-secondary/60 hover:bg-secondary transition-colors"
              >
                <Github className="w-3.5 h-3.5" />
                {project.liveUrl ? "Code" : "Repository"}
              </a>
            )}
            <div className="flex-1" />
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-muted-foreground group-hover:text-accent transition-colors">
              <span className="hidden sm:inline">Inspect</span>
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </div>
        </div>
      </div>
    </article>
  );
};

const Projects = () => {
  const { ref: projectsRef, isVisible: projectsVisible } = useScrollAnimation();
  const [filter, setFilter] = useState<ProjectGroup>("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const displayedProjects = useMemo(() => {
    const items = projectsData.filter((project) => filter === "All" || project.category === filter);
    const orderIndex = new Map(preferredProjectOrder.map((id, index) => [id, index]));
    return items.slice().sort((a, b) => {
      const aOrder = orderIndex.get(a.id) ?? Number.MAX_SAFE_INTEGER;
      const bOrder = orderIndex.get(b.id) ?? Number.MAX_SAFE_INTEGER;
      if (aOrder !== bOrder) return aOrder - bOrder;
      return projectsData.indexOf(a) - projectsData.indexOf(b);
    });
  }, [filter]);

  const { visible: visibleCards, setRef: setCardRef } = useStaggeredReveal(displayedProjects.length);

  const filterCounts = useMemo(() => {
    const counts: Record<string, number> = { All: projectsData.length };
    projectsData.forEach((p) => {
      counts[p.category] = (counts[p.category] || 0) + 1;
    });
    return counts;
  }, []);

  return (
    <section id="projects" ref={projectsRef} className="py-20 sm:py-24 bg-transparent relative overflow-hidden">
      <div className="aurora-bg" aria-hidden />
      <div className="max-w-7xl mx-auto px-5 sm:px-6 relative z-10">
        {/* Section Header */}
        <div className={`mb-10 sm:mb-12 ${projectsVisible ? "scroll-animate" : "opacity-0"}`}>
          <span className="eyebrow">Selected Work</span>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mt-4">
            <div>
              <h2 className="display-heading text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight">
                Engineered AI Systems.
              </h2>
              <p className="text-muted-foreground text-base sm:text-lg mt-3 max-w-2xl">
                Production-grade AI platforms, live deployments, and applied research implementations.
              </p>
            </div>

            {/* Clean Clay/Glass Filter Tabs */}
            <div className="flex justify-start overflow-x-auto pb-2 sm:pb-0">
              <div className="clay-well inline-flex items-center rounded-2xl p-1.5 border border-border min-w-max gap-1">
                {filterGroups.map((group) => (
                  <button
                    key={group}
                    type="button"
                    onClick={() => setFilter(group)}
                    className={`px-3.5 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 whitespace-nowrap flex items-center gap-2 ${
                      filter === group
                        ? "bg-foreground text-background shadow-md"
                        : "text-muted-foreground hover:text-foreground hover:bg-secondary/70"
                    }`}
                  >
                    <span>{group}</span>
                    <span
                      className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${
                        filter === group
                          ? "bg-background/20 text-background"
                          : "bg-secondary text-muted-foreground"
                      }`}
                    >
                      {filterCounts[group] || 0}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
          <div className="section-rule mt-8" />
        </div>

        {/* Project Cards Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {displayedProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              accent={projectAccents[project.id] || "#6366f1"}
              isFeatured={featuredKeys.has(project.title)}
              isLive={Boolean(project.liveUrl)}
              isVisible={visibleCards.has(index)}
              setCardRef={setCardRef(index)}
              onSelect={() => setSelectedProject(project)}
            />
          ))}
        </div>
      </div>

      {/* Detail Case Study Modal */}
      {selectedProject && (
        <ProjectDetailModal
          project={selectedProject}
          isOpen={Boolean(selectedProject)}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  );
};

export default Projects;
