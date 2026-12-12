import { useMemo, useState } from "react";
import { ExternalLink, Github, Star, ArrowUpRight } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { projectsData, type Project } from "@/data/projects";
import ProjectDetailModal from "@/components/ProjectDetailModal";

type ProjectGroup = "All" | "Live Projects" | "Codes" | "ML/Datasets";

const filterGroups: ProjectGroup[] = ["All", "Live Projects", "Codes", "ML/Datasets"];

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

  const filterCounts = useMemo(() => {
    const counts: Record<string, number> = { All: projectsData.length };
    projectsData.forEach((p) => {
      counts[p.category] = (counts[p.category] || 0) + 1;
    });
    return counts;
  }, []);

  return (
    <section id="projects" ref={projectsRef} className="py-16 sm:py-24 relative">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 relative z-10">
        {/* Section Header */}
        <div className={`mb-10 sm:mb-12 ${projectsVisible ? "scroll-animate" : "opacity-0"}`}>
          <span className="eyebrow">Selected Work</span>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mt-4">
            <div>
              <h2 className="display-heading text-3xl sm:text-5xl font-extrabold tracking-tight">
                Engineered AI Systems.
              </h2>
              <p className="text-muted-foreground text-base sm:text-lg mt-3 max-w-2xl">
                End-to-end applied AI platforms, live deployments, computer vision pipelines, and open-source ML implementations.
              </p>
            </div>

            {/* Clean Category Filter Tabs */}
            <div className="flex overflow-x-auto pb-1 -mx-1 px-1">
              <div className="inline-flex items-center bg-secondary/80 rounded-full p-1 border border-border min-w-max gap-1">
                {filterGroups.map((group) => (
                  <button
                    key={group}
                    type="button"
                    onClick={() => setFilter(group)}
                    className={`px-3.5 sm:px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition-all whitespace-nowrap flex items-center gap-1.5 ${
                      filter === group
                        ? "bg-foreground text-background shadow-sm"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    <span>{group}</span>
                    <span
                      className={`text-[10px] font-mono px-1.5 py-0.5 rounded-full ${
                        filter === group
                          ? "bg-background/20 text-background"
                          : "bg-background/60 text-muted-foreground"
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

        {/* Clean Architectural Project Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {displayedProjects.map((project) => {
            const isLive = Boolean(project.liveUrl);
            const isFeatured = featuredKeys.has(project.title);
            const primaryMetric = project.metrics?.[0];

            return (
              <article
                key={project.id}
                onClick={() => setSelectedProject(project)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedProject(project);
                  }
                }}
                className="surface-card group rounded-2xl overflow-hidden cursor-pointer flex flex-col hover:-translate-y-1 transition-all duration-300"
              >
                {/* Clean Unobstructed Project Image Frame */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-900 border-b border-border/60">
                  <img
                    src={project.image}
                    alt={`${project.title} preview`}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />

                  {/* Subtle top edge gradient only behind pills for legibility */}
                  <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-black/45 to-transparent pointer-events-none" />

                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 pointer-events-none">
                    {isFeatured ? (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-slate-950/80 backdrop-blur-md text-white border border-white/15">
                        <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                        Featured
                      </span>
                    ) : (
                      <span />
                    )}

                    {isLive && (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-emerald-600/90 backdrop-blur-md text-white shadow-xs">
                        <span className="w-1.5 h-1.5 rounded-full bg-white" />
                        Live
                      </span>
                    )}
                  </div>
                </div>

                {/* Structured Card Body */}
                <div className="p-5 sm:p-6 flex flex-col flex-1 justify-between gap-4">
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2 text-[11px] font-mono">
                      <span className="uppercase tracking-wider font-semibold text-muted-foreground">
                        {project.category}
                      </span>
                      {primaryMetric && (
                        <span className="px-2 py-0.5 rounded-md bg-accent/10 text-accent font-semibold border border-accent/20 truncate max-w-[55%]">
                          {primaryMetric.value} · {primaryMetric.label}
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

                  {/* Tech Stack & Footer Links */}
                  <div className="space-y-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.techStack.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-0.5 rounded-md text-[11px] font-medium bg-secondary/80 text-foreground border border-border/70"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.techStack.length > 4 && (
                        <span className="px-2 py-0.5 rounded-md text-[11px] font-mono font-medium bg-secondary/50 text-muted-foreground border border-border/60">
                          +{project.techStack.length - 4}
                        </span>
                      )}
                    </div>

                    <div className="pt-3.5 border-t border-border/70 flex items-center gap-2">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-foreground text-background hover:opacity-90 transition-opacity"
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
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border border-border bg-secondary/60 hover:bg-secondary text-foreground transition-colors"
                        >
                          <Github className="w-3.5 h-3.5" />
                          {project.liveUrl ? "Code" : "Repository"}
                        </a>
                      )}
                      <div className="flex-1" />
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-muted-foreground group-hover:text-accent transition-colors">
                        Details
                        <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Project Case Study Modal */}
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
