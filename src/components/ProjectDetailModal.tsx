import { useState, useEffect } from "react";
import { X, Github, ExternalLink, ChevronLeft, ChevronRight, Zap, Target, Layers, BarChart3 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";
import type { Project } from "@/data/projects";

interface ProjectDetailModalProps {
  project: Project;
  isOpen: boolean;
  onClose: () => void;
}

const ProjectDetailModal = ({ project, isOpen, onClose }: ProjectDetailModalProps) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  const images = project.images?.length ? project.images : [project.image].filter(Boolean);
  const keyFeatures = project.features || [];
  const technical = {
    approach: project.implementation?.approach || "",
    technologyChoices: project.implementation?.technologies || [],
    architecture: project.architecture || "",
  };

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 915);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    if (isOpen) {
      setCurrentImageIndex(0);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft" && images.length > 1) {
        setCurrentImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
      }
      if (e.key === "ArrowRight" && images.length > 1) {
        setCurrentImageIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose, images.length]);

  if (!isOpen) return null;

  const nextImage = () => setCurrentImageIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  const prevImage = () => setCurrentImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));

  const TechBadge = ({ name }: { name: string }) => (
    <span className="inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-semibold bg-secondary text-foreground border border-border">
      {name}
    </span>
  );

  const MetricCard = ({ metric }: { metric: { value: string; label: string; description?: string } }) => (
    <div className="p-4 sm:p-5 rounded-xl border border-border bg-secondary/40">
      <div className="text-2xl sm:text-3xl font-extrabold text-accent mb-1">{metric.value}</div>
      <div className="text-sm font-semibold text-foreground">{metric.label}</div>
      {metric.description && <div className="text-xs text-muted-foreground mt-1">{metric.description}</div>}
    </div>
  );

  const HeroSection = ({ height = "h-64" }: { height?: string }) => (
    <div className={`relative ${height} overflow-hidden bg-slate-950`}>
      <img
        src={images[currentImageIndex]}
        alt={project.title}
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent" />

      <div className="absolute bottom-5 left-5 right-5 z-10">
        {project.category && (
          <span className="inline-block text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full bg-white/15 backdrop-blur-md text-white border border-white/20 mb-2">
            {project.category}
          </span>
        )}
        <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">{project.title}</h2>
        <div className="flex flex-wrap gap-2">
          {project.githubUrl && (
            <Button
              size="sm"
              variant="secondary"
              className="rounded-full gap-2 bg-white/15 backdrop-blur-md text-white border-white/20 hover:bg-white/25 text-xs font-semibold"
              asChild
            >
              <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                <Github className="w-3.5 h-3.5" /> GitHub
              </a>
            </Button>
          )}
          {project.liveUrl && (
            <Button size="sm" className="rounded-full gap-2 bg-accent hover:bg-accent/90 text-white text-xs font-semibold" asChild>
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="w-3.5 h-3.5" /> Live Demo
              </a>
            </Button>
          )}
        </div>
      </div>

      {images.length > 1 && (
        <>
          <button
            type="button"
            onClick={prevImage}
            aria-label="Previous image"
            className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center text-white hover:bg-black/75 z-20"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={nextImage}
            aria-label="Next image"
            className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center text-white hover:bg-black/75 z-20"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1.5 z-20">
            {images.map((_, idx) => (
              <button
                key={idx}
                type="button"
                aria-label={`Image ${idx + 1}`}
                onClick={() => setCurrentImageIndex(idx)}
                className={cn("h-1.5 rounded-full transition-all", idx === currentImageIndex ? "bg-white w-5" : "bg-white/40 w-1.5")}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );

  const OverviewContent = () => (
    <div className="space-y-6">
      <div>
        <h3 className="font-semibold text-base sm:text-lg mb-2 flex items-center gap-2 text-foreground">
          <Target className="w-4 h-4 text-accent" /> Overview
        </h3>
        <p className="text-muted-foreground leading-relaxed text-sm sm:text-base">{project.fullDescription}</p>
      </div>

      {keyFeatures.length > 0 && (
        <div>
          <h3 className="font-semibold text-base sm:text-lg mb-3 flex items-center gap-2 text-foreground">
            <Zap className="w-4 h-4 text-accent" /> Key Highlights
          </h3>
          <div className="grid gap-2.5">
            {keyFeatures.map((feature, idx) => (
              <div
                key={idx}
                className="flex items-start gap-3 p-3 rounded-xl border border-border bg-secondary/35"
              >
                <span className="w-6 h-6 rounded-lg flex items-center justify-center bg-accent text-white text-xs font-bold flex-shrink-0">
                  {idx + 1}
                </span>
                <p className="text-sm text-foreground">{feature}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {project.challenges && project.challenges.length > 0 && (
        <div>
          <h3 className="font-semibold text-base sm:text-lg mb-3 text-foreground">Engineering Challenges</h3>
          <div className="space-y-2">
            {project.challenges.map((item, idx) => (
              <div key={idx} className="p-3.5 rounded-xl border-l-2 border-accent bg-secondary/30">
                <p className="text-sm text-muted-foreground">{item}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );

  const TechnicalContent = () => (
    <div className="space-y-6">
      {technical.approach && (
        <div>
          <h3 className="font-semibold text-base sm:text-lg mb-2 flex items-center gap-2 text-foreground">
            <Layers className="w-4 h-4 text-accent" /> Implementation
          </h3>
          <p className="text-muted-foreground leading-relaxed text-sm sm:text-base">{technical.approach}</p>
        </div>
      )}

      {technical.technologyChoices.length > 0 && (
        <div>
          <h3 className="font-semibold text-base sm:text-lg mb-3 text-foreground">Technology Choices</h3>
          <div className="grid gap-2.5">
            {technical.technologyChoices.map((tech, idx) => (
              <div key={idx} className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 p-3 rounded-xl border border-border bg-secondary/35">
                <TechBadge name={tech.name} />
                <p className="text-sm text-muted-foreground flex-1">{tech.reason}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {technical.architecture && (
        <div>
          <h3 className="font-semibold text-base sm:text-lg mb-2 text-foreground">System Flow</h3>
          <div className="p-4 rounded-xl font-mono text-xs leading-relaxed border border-border bg-slate-950 text-slate-200 whitespace-pre-wrap">
            {technical.architecture}
          </div>
        </div>
      )}
    </div>
  );

  const MetricsContent = () => (
    <div className="space-y-4">
      <h3 className="font-semibold text-base sm:text-lg flex items-center gap-2 text-foreground">
        <BarChart3 className="w-4 h-4 text-accent" /> Performance &amp; Signals
      </h3>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {(project.metrics || []).map((metric, idx) => (
          <MetricCard key={idx} metric={metric} />
        ))}
      </div>
    </div>
  );

  if (isMobile) {
    return (
      <>
        <div className="fixed inset-0 z-[100] bg-black/75 backdrop-blur-xs" onClick={onClose} />
        <div
          className="fixed inset-x-0 bottom-0 z-[101] h-[90dvh] bg-card border-t border-border rounded-t-[24px] shadow-2xl animate-slide-up flex flex-col"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex justify-center pt-3 pb-1">
            <div className="w-12 h-1.5 bg-border rounded-full" />
          </div>

          <Button
            onClick={onClose}
            size="icon"
            variant="ghost"
            aria-label="Close project details"
            className="absolute right-3 top-3 w-8 h-8 rounded-full bg-secondary z-[200]"
          >
            <X className="w-4 h-4" />
          </Button>

          <ScrollArea className="flex-1 px-4 pb-8">
            <div className="rounded-xl overflow-hidden mt-2">
              <HeroSection height="h-48" />
            </div>

            <div className="flex flex-wrap gap-1.5 my-4">
              {(project.techStack || project.tags || []).map((tech) => (
                <TechBadge key={tech} name={tech} />
              ))}
            </div>

            <Tabs defaultValue="overview" className="mb-6">
              <div className="sticky top-0 z-40 pb-3 bg-card/95 backdrop-blur-md">
                <TabsList className="w-full grid grid-cols-3">
                  <TabsTrigger value="overview" className="rounded-full text-xs">Overview</TabsTrigger>
                  <TabsTrigger value="technical" className="rounded-full text-xs">Technical</TabsTrigger>
                  <TabsTrigger value="metrics" className="rounded-full text-xs">Metrics</TabsTrigger>
                </TabsList>
              </div>
              <TabsContent value="overview" className="mt-0"><OverviewContent /></TabsContent>
              <TabsContent value="technical" className="mt-0"><TechnicalContent /></TabsContent>
              <TabsContent value="metrics" className="mt-0"><MetricsContent /></TabsContent>
            </Tabs>
          </ScrollArea>
        </div>
      </>
    );
  }

  return (
    <>
      <div className="fixed inset-0 z-[100] bg-black/75 backdrop-blur-xs" onClick={onClose} />
      <div
        className="fixed left-1/2 top-1/2 z-[101] w-[92vw] max-w-[980px] h-[88vh] -translate-x-1/2 -translate-y-1/2 bg-card border border-border rounded-2xl shadow-2xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <Button
          onClick={onClose}
          size="icon"
          variant="ghost"
          aria-label="Close project details"
          className="absolute right-4 top-4 w-9 h-9 rounded-full bg-black/50 backdrop-blur-md text-white hover:bg-black/75 z-[200]"
        >
          <X className="w-4 h-4" />
        </Button>

        <ScrollArea className="flex-1">
          <div className="relative">
            <HeroSection height="h-[300px]" />

            <div className="px-7 py-4 border-b border-border bg-card">
              <div className="flex flex-wrap gap-2">
                {(project.techStack || project.tags || []).map((tech) => (
                  <TechBadge key={tech} name={tech} />
                ))}
              </div>
            </div>

            <Tabs defaultValue="overview" className="px-7 py-5">
              <TabsList className="inline-flex h-10 items-center justify-center rounded-full bg-secondary p-1 mb-5">
                <TabsTrigger value="overview" className="rounded-full px-5 text-xs font-semibold">Overview</TabsTrigger>
                <TabsTrigger value="technical" className="rounded-full px-5 text-xs font-semibold">Technical</TabsTrigger>
                <TabsTrigger value="metrics" className="rounded-full px-5 text-xs font-semibold">Metrics</TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="mt-0"><OverviewContent /></TabsContent>
              <TabsContent value="technical" className="mt-0"><TechnicalContent /></TabsContent>
              <TabsContent value="metrics" className="mt-0"><MetricsContent /></TabsContent>
            </Tabs>
          </div>
        </ScrollArea>
      </div>
    </>
  );
};

export default ProjectDetailModal;
