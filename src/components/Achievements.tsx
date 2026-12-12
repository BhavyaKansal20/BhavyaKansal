import { useEffect, useState } from "react";
import { Award, Building2, ChevronLeft, ChevronRight, FileCheck2, Images, Play, Pause, Sparkles, Trophy } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { useTiltCard } from "@/hooks/useTiltCard";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

interface PhotoItem {
  src: string;
  caption: string;
  objectPosition?: string;
}

interface MilestoneEntry {
  id: string;
  group: "Milestones & Honors" | "Professional Exposure";
  title: string;
  subtitle: string;
  highlightBadge: string;
  description: string;
  accentColor: string;
  photos: PhotoItem[];
  certificate?: {
    label: string;
    src: string;
    originalUrl: string;
  };
}

const safeUrl = (path: string) => encodeURI(path).replace(/\(/g, "%28").replace(/\)/g, "%29");

const milestoneEntries: MilestoneEntry[] = [
  {
    id: "sih-hackathon",
    group: "Milestones & Honors",
    title: "SIH Internal Hackathon",
    subtitle: "Organizer Volunteer · Internal Smart India Hackathon Initiatives",
    highlightBadge: "2× Second Runner-Up",
    description:
      "Recognized as organizer volunteer Internal Smart India Hackathon selection initiatives alongside earning 2× Second Runner-Up honors.",
    accentColor: "#f59e0b",
    photos: [
      {
        src: "/SIH photos/WhatsApp Image 2026-12-12 at 23.32.55 (1).jpeg",
        caption: "Volunteering & organizing Thapar Internal SIH 2026 under CSED Department",
        objectPosition: "object-[50%_38%]",
      },
      {
        src: "/SIH photos/WhatsApp Image 2026-12-12 at 23.32.55 (2).jpeg",
        caption: "Official Organizer Volunteer ID — Thapar Internal SIH 2026 (CSED)",
        objectPosition: "object-center",
      },
      {
        src: "/certificates/tpc hackathon.jpg",
        caption: "Internal Hackathon 2025 — 3rd Position / 2nd Runner-Up Certificate",
        objectPosition: "object-center",
      },
    ],
    certificate: {
      label: "View Hackathon Certificate",
      src: "/certificates/tpc hackathon.jpg",
      originalUrl: "/certificates/tpc hackathon.jpg",
    },
  },
  {
    id: "iit-ropar-internship",
    group: "Milestones & Honors",
    title: "IIT Ropar × NIELIT Ropar",
    subtitle: "6-Month Applied AI & ML Research Internship · Grade S (90/100)",
    highlightBadge: "26 Weeks · Grade S",
    description:
      "Completed a six-month research internship focused on applied AI, machine learning, and research-oriented development.",
    accentColor: "#10b981",
    photos: [
      {
        src: "/IITR Photos/WhatsApp Image 2026-12-12 at 23.42.10.jpeg",
        caption: "At IIT Ropar main gate during the six-month research internship",
        objectPosition: "object-center",
      },
      {
        src: "/IITR Photos/WhatsApp Image 2026-12-12 at 23.42.10 (3).jpeg",
        caption: "With fellow interns at IIT Ropar Research Scholars showcase wall",
        objectPosition: "object-center",
      },
      {
        src: "/IITR Photos/WhatsApp Image 2026-12-12 at 23.42.10 (2).jpeg",
        caption: "Developing applied AI & computer vision pipelines at IIT Ropar",
        objectPosition: "object-[50%_35%]",
      },
      {
        src: "/IITR Photos/WhatsApp Image 2026-12-12 at 23.42.10 (1).jpeg",
        caption: "Indian Institute of Technology Ropar campus landmark",
        objectPosition: "object-[50%_58%]",
      },
    ],
    certificate: {
      label: "View Internship Certificate",
      src: "/certificates/iit-certificate.jpg",
      originalUrl: "/certificates/iit certificate.pdf",
    },
  },
  {
    id: "ai-impact-summit",
    group: "Professional Exposure",
    title: "AI Impact Summit Delhi 2026",
    subtitle: "Special Invite Guest · Organized by Indian Govt | Ministry of Education | MeitY",
    highlightBadge: "VIP Guest Delegate",
    description:
      "Participated as a VIP guest delegate at the AI Impact Summit 2026, engaging with developments across the AI ecosystem.",
    accentColor: "#6366f1",
    photos: [
      {
        src: "/AI Impact photos/WhatsApp Image 2026-12-09 at 13.08.53.jpeg",
        caption: "Google × AI Impact Summit Pavilion, New Delhi",
        objectPosition: "object-[50%_35%]",
      },
      {
        src: "/AI Impact photos/WhatsApp Image 2026-12-12 at 23.48.32 (2).jpeg",
        caption: "VIP Guest Delegate — India AI Impact Expo 2026",
      },
      {
        src: "/AI Impact photos/WhatsApp Image 2026-12-12 at 23.48.31.jpeg",
        caption: "Plenary Stage at India AI Impact Summit 2026",
      },
      {
        src: "/AI Impact photos/WhatsApp Image 2026-12-12 at 23.48.32 (1).jpeg",
        caption: "Bharat Mandapam International Flags Courtyard, New Delhi",
      },
      {
        src: "/AI Impact photos/WhatsApp Image 2026-12-12 at 23.48.32.jpeg",
        caption: "Pax Silica — Silicon Supply Chain Ministerial Session",
      },
      {
        src: "/AI Impact photos/WhatsApp Image 2026-12-12 at 23.48.30 (1).jpeg",
        caption: "India AI Impact Summit Installation — Bharat Mandapam",
      },
      {
        src: "/AI Impact photos/WhatsApp Image 2026-12-09 at 13.09.29.jpeg",
        caption: "Sovereign AI & Cloud Infrastructure Pavilions",
      },
      {
        src: "/AI Impact photos/WhatsApp Image 2026-12-09 at 13.09.29 (1).jpeg",
        caption: "Enterprise AI & Security Showcases at Bharat Mandapam",
      },
      {
        src: "/AI Impact photos/WhatsApp Image 2026-12-09 at 13.09.29 (2).jpeg",
        caption: "Made in Bharat Sovereign AI & Voice Agent Floor",
      },
      {
        src: "/AI Impact photos/WhatsApp Image 2026-12-12 at 23.48.30.jpeg",
        caption: "Bharat Mandapam Panchtatva Hall",
      },
    ],
  },
  {
    id: "convergence-india",
    group: "Professional Exposure",
    title: "Convergence India Expo 2026",
    subtitle: "Technology & Innovation Exposure · VIP Guest Delegate",
    highlightBadge: "VIP Guest Delegate",
    description:
      "Participated as a VIP guest delegate in the technology exhibition ecosystem, exploring developments across emerging technologies and innovation.",
    accentColor: "#0ea5e9",
    photos: [
      {
        src: "/Convergence photos/WhatsApp Image 2026-12-13 at 00.07.05.jpeg",
        caption: "33rd Convergence India Expo & Startup Hub Entrance",
        objectPosition: "object-[50%_55%]",
      },
      {
        src: "/Convergence photos/WhatsApp Image 2026-12-13 at 00.07.05 (2).jpeg",
        caption: "Global Tech & Smart Infrastructure Pavilions",
      },
      {
        src: "/Convergence photos/WhatsApp Image 2026-12-13 at 00.07.05 (3).jpeg",
        caption: "Startup Hub Expo Founder & Innovation Panel",
      },
      {
        src: "/Convergence photos/WhatsApp Image 2026-12-13 at 00.07.04.jpeg",
        caption: "Emerging Mobility, Hardware & Deep-Tech Floor",
      },
      {
        src: "/Convergence photos/WhatsApp Image 2026-12-13 at 00.07.05 (1).jpeg",
        caption: "Engaging with founders across the Startup Hub ecosystem",
      },
    ],
  },
];

type GroupFilter = "All" | "Milestones & Honors" | "Professional Exposure";

const KineticMilestoneCard = ({
  entry,
  onInspectGallery,
  onInspectCertificate,
}: {
  entry: MilestoneEntry;
  onInspectGallery: (entry: MilestoneEntry, startIndex: number) => void;
  onInspectCertificate: (cert: NonNullable<MilestoneEntry["certificate"]>, title: string) => void;
}) => {
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const tilt = useTiltCard(5);
  const photos = entry.photos;

  // Auto-cycle stacked 3D photo deck smoothly unless hovered
  useEffect(() => {
    if (isPaused || photos.length <= 1) return;
    if (typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % photos.length);
    }, 3400);
    return () => window.clearInterval(timer);
  }, [isPaused, photos.length]);

  const prevIdx = (activeIdx - 1 + photos.length) % photos.length;
  const nextIdx = (activeIdx + 1) % photos.length;

  return (
    <article
      ref={tilt.cardRef}
      onMouseMove={tilt.onMouseMove}
      onMouseLeave={() => {
        tilt.onMouseLeave();
        setIsPaused(false);
      }}
      onMouseEnter={() => setIsPaused(true)}
      className="glass-card rounded-3xl p-5 sm:p-6 flex flex-col justify-between gap-5 relative overflow-hidden group"
    >
      <div className="card-spotlight" ref={tilt.spotRef} />

      {/* Accent top sweep */}
      <div
        className="absolute inset-x-0 top-0 h-[2.5px] z-20"
        style={{
          background: `linear-gradient(90deg, transparent, ${entry.accentColor}, transparent)`,
        }}
      />

      <div className="space-y-4">
        {/* Card Header Metadata */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] font-bold text-muted-foreground">
            {entry.group === "Milestones & Honors" ? (
              <Trophy className="w-3.5 h-3.5" style={{ color: entry.accentColor }} />
            ) : (
              <Building2 className="w-3.5 h-3.5" style={{ color: entry.accentColor }} />
            )}
            {entry.group}
          </span>

          <span
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold border"
            style={{
              color: entry.accentColor,
              backgroundColor: `${entry.accentColor}14`,
              borderColor: `${entry.accentColor}35`,
            }}
          >
            <Sparkles className="w-3 h-3" />
            {entry.highlightBadge}
          </span>
        </div>

        <div>
          <h3 className="text-xl sm:text-2xl font-bold text-foreground leading-snug">{entry.title}</h3>
          <p className="text-xs sm:text-sm font-semibold text-accent mt-0.5">{entry.subtitle}</p>
          <p className="text-sm text-muted-foreground mt-2 leading-relaxed" style={{ textAlign: "justify" }}>
            {entry.description}
          </p>
        </div>

        {/* ── Unique Kinetic 3D Stacked Photo Stage ── */}
        <div className="relative pt-2 pb-1">
          <div className="relative h-60 sm:h-64 w-full flex items-center justify-center perspective-[1200px]">
            {/* Left fanned ghost layer */}
            {photos.length > 2 && (
              <div
                aria-hidden="true"
                className="absolute inset-x-4 top-2 bottom-2 rounded-2xl overflow-hidden border border-border/60 shadow-md opacity-45 -rotate-3 -translate-x-2 scale-[0.94] transition-transform duration-500 group-hover:-rotate-6 group-hover:-translate-x-3 pointer-events-none"
              >
                <img
                  src={safeUrl(photos[prevIdx].src)}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover blur-[1px]"
                />
              </div>
            )}

            {/* Right fanned ghost layer */}
            {photos.length > 1 && (
              <div
                aria-hidden="true"
                className="absolute inset-x-4 top-2 bottom-2 rounded-2xl overflow-hidden border border-border/60 shadow-md opacity-55 rotate-3 translate-x-2 scale-[0.95] transition-transform duration-500 group-hover:rotate-6 group-hover:translate-x-3 pointer-events-none"
              >
                <img
                  src={safeUrl(photos[nextIdx].src)}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover blur-[0.5px]"
                />
              </div>
            )}

            {/* Front Active Photo Stage */}
            <div
              onClick={() => onInspectGallery(entry, activeIdx)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onInspectGallery(entry, activeIdx);
                }
              }}
              className="relative z-10 w-full h-full rounded-2xl overflow-hidden border border-border/80 bg-slate-950 shadow-2xl cursor-pointer group/stage"
            >
              <img
                key={photos[activeIdx].src}
                src={safeUrl(photos[activeIdx].src)}
                alt={photos[activeIdx].caption}
                loading="lazy"
                decoding="async"
                className={`w-full h-full object-cover ${photos[activeIdx].objectPosition || "object-center"} transition-transform duration-700 ease-out group-hover/stage:scale-[1.04]`}
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent pointer-events-none" />

              {/* Top Controls Overlay */}
              <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between gap-2 z-10">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsPaused((p) => !p);
                  }}
                  aria-label={isPaused ? "Resume slideshow" : "Pause slideshow"}
                  className="px-2.5 py-1 rounded-full bg-black/55 backdrop-blur-md text-white text-[10px] font-semibold border border-white/15 inline-flex items-center gap-1 hover:bg-black/75 transition-colors"
                >
                  {isPaused ? <Play className="w-2.5 h-2.5" /> : <Pause className="w-2.5 h-2.5" />}
                  <span>{activeIdx + 1} / {photos.length}</span>
                </button>

                <span className="px-2.5 py-1 rounded-full bg-black/55 backdrop-blur-md text-white text-[10px] font-semibold border border-white/15 inline-flex items-center gap-1">
                  <Images className="w-3 h-3" />
                  Click to Expand
                </span>
              </div>

              {/* Prev/Next Navigation Arrows */}
              {photos.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous milestone photo"
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveIdx(prevIdx);
                    }}
                    className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/55 hover:bg-black/80 text-white flex items-center justify-center border border-white/15 transition-opacity opacity-90 sm:opacity-0 sm:group-hover/stage:opacity-100 z-10"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next milestone photo"
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveIdx(nextIdx);
                    }}
                    className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/55 hover:bg-black/80 text-white flex items-center justify-center border border-white/15 transition-opacity opacity-90 sm:opacity-0 sm:group-hover/stage:opacity-100 z-10"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </>
              )}

              {/* Bottom Caption */}
              <div className="absolute bottom-2.5 left-3 right-3 z-10 pointer-events-none">
                <p className="text-xs sm:text-[13px] font-medium text-white line-clamp-2 drop-shadow-sm">
                  {photos[activeIdx].caption}
                </p>
              </div>
            </div>
          </div>

          {/* ── Synchronized Continuous Gliding Mini-Filmstrip ── */}
          {photos.length > 1 && (
            <div className="mt-3 relative overflow-hidden rounded-xl border border-border/60 bg-secondary/40 p-1.5 group/strip">
              <div className="animate-filmstrip flex gap-2">
                {[...photos, ...photos].map((photo, idx) => {
                  const realIdx = idx % photos.length;
                  const isActive = realIdx === activeIdx;
                  return (
                    <button
                      key={`${photo.src}-${idx}`}
                      type="button"
                      onMouseEnter={() => {
                        setIsPaused(true);
                        setActiveIdx(realIdx);
                      }}
                      onClick={(e) => {
                        e.stopPropagation();
                        setIsPaused(true);
                        setActiveIdx(realIdx);
                      }}
                      aria-label={`Select photo ${realIdx + 1}`}
                      className={`relative flex-shrink-0 w-14 h-11 rounded-lg overflow-hidden border-2 transition-all duration-200 ${
                        isActive
                          ? "scale-105 shadow-md opacity-100"
                          : "border-transparent opacity-65 hover:opacity-100"
                      }`}
                      style={isActive ? { borderColor: entry.accentColor } : undefined}
                    >
                      <img
                        src={safeUrl(photo.src)}
                        alt={photo.caption}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover"
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Card Footer Actions */}
      <div className="pt-3.5 border-t border-border/60 flex flex-wrap items-center justify-between gap-2">
        <Button
          type="button"
          size="sm"
          variant="outline"
          onClick={() => onInspectGallery(entry, activeIdx)}
          className="rounded-full gap-1.5 px-4 text-xs font-semibold border-border bg-card/60 hover:bg-secondary"
        >
          <Images className="w-3.5 h-3.5 text-accent" />
          Open Album ({photos.length})
        </Button>

        {entry.certificate && (
          <Button
            type="button"
            size="sm"
            onClick={() => onInspectCertificate(entry.certificate!, entry.title)}
            className="rounded-full gap-1.5 px-4 text-xs font-semibold"
          >
            <FileCheck2 className="w-3.5 h-3.5" />
            {entry.certificate.label}
          </Button>
        )}
      </div>
    </article>
  );
};

const Achievements = () => {
  const { ref, isVisible } = useScrollAnimation();
  const [groupFilter, setGroupFilter] = useState<GroupFilter>("All");
  const [galleryState, setGalleryState] = useState<{ entry: MilestoneEntry; index: number } | null>(null);
  const [certPreview, setCertPreview] = useState<{ title: string; src: string; originalUrl: string } | null>(null);

  const visibleEntries = milestoneEntries.filter(
    (entry) => groupFilter === "All" || entry.group === groupFilter
  );

  // Build flat panoramic photo streams from all 4 achievement folders for the live kinetic marquee
  const allStreamPhotos = milestoneEntries.flatMap((entry) =>
    entry.photos.map((photo, idx) => ({ entry, photo, idx }))
  );
  const rowA = [...allStreamPhotos, ...allStreamPhotos];
  const rowB = [...allStreamPhotos.slice().reverse(), ...allStreamPhotos.slice().reverse()];

  // Keyboard navigation inside fullscreen gallery
  useEffect(() => {
    if (!galleryState) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        setGalleryState((prev) =>
          prev
            ? { ...prev, index: (prev.index - 1 + prev.entry.photos.length) % prev.entry.photos.length }
            : null
        );
      } else if (e.key === "ArrowRight") {
        setGalleryState((prev) =>
          prev ? { ...prev, index: (prev.index + 1) % prev.entry.photos.length } : null
        );
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [galleryState]);

  return (
    <section id="achievements" ref={ref} className="py-20 sm:py-24 bg-transparent relative overflow-hidden">
      <div className="aurora-bg" aria-hidden />
      <div className="max-w-7xl mx-auto px-5 sm:px-6 relative z-10">
        {/* Editorial Header */}
        <div className={`mb-10 sm:mb-12 ${isVisible ? "scroll-animate" : "opacity-0"}`}>
          <span className="eyebrow">Milestones</span>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mt-4">
            <div>
              <h2 className="display-heading text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight">
                Recognition Along the Journey.
              </h2>
              <p className="text-muted-foreground text-base sm:text-lg mt-3 max-w-2xl">
                Hackathon honors, national research internships, and VIP government &amp; industry summit representation.
              </p>
            </div>

            {/* Filter Switcher */}
            <div className="flex overflow-x-auto pb-1">
              <div className="clay-well inline-flex items-center rounded-2xl p-1.5 border border-border min-w-max gap-1">
                {(["All", "Milestones & Honors", "Professional Exposure"] as GroupFilter[]).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setGroupFilter(tab)}
                    className={`px-3.5 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap ${
                      groupFilter === tab
                        ? "bg-foreground text-background shadow-md"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>
          </div>
          <div className="section-rule mt-8" />
        </div>

        {/* 2x2 Kinetic Stacked Milestone Grid */}
        <div className="grid lg:grid-cols-2 gap-7 sm:gap-8">
          {visibleEntries.map((entry) => (
            <KineticMilestoneCard
              key={entry.id}
              entry={entry}
              onInspectGallery={(selected, startIndex) => setGalleryState({ entry: selected, index: startIndex })}
              onInspectCertificate={(cert, entryTitle) =>
                setCertPreview({ title: `${entryTitle} — ${cert.label}`, src: cert.src, originalUrl: cert.originalUrl })
              }
            />
          ))}
        </div>

        {/* Continuous Dual-Direction Panoramic Moment Ribbon */}
        <div className="mt-14 space-y-4">
          <div className="flex items-center justify-between">
            <span className="eyebrow">Live Field Highlights Stream</span>
            <span className="text-xs text-muted-foreground hidden sm:inline">
              Hover to pause · Click any frame to inspect
            </span>
          </div>

          <div className="glass-card rounded-3xl p-4 sm:p-5 overflow-hidden kinetic-pause-hover relative">
            {/* Fade Masks */}
            <div className="absolute left-0 top-0 bottom-0 w-10 sm:w-20 bg-gradient-to-r from-background/90 to-transparent z-10 pointer-events-none" />
            <div className="absolute right-0 top-0 bottom-0 w-10 sm:w-20 bg-gradient-to-l from-background/90 to-transparent z-10 pointer-events-none" />

            <div className="space-y-3 overflow-hidden">
              {/* Track 1 — Left */}
              <div className="animate-kinetic-left flex gap-3">
                {rowA.map(({ entry, photo, idx }, i) => (
                  <button
                    key={`rowA-${entry.id}-${idx}-${i}`}
                    type="button"
                    onClick={() => setGalleryState({ entry, index: idx })}
                    className="relative flex-shrink-0 w-44 sm:w-52 h-28 sm:h-32 rounded-2xl overflow-hidden border border-border/70 group/frame cursor-pointer hover:scale-[1.03] transition-transform duration-300"
                  >
                    <img
                      src={safeUrl(photo.src)}
                      alt={photo.caption}
                      loading="lazy"
                      decoding="async"
                      className={`w-full h-full object-cover ${photo.objectPosition || "object-center"}`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-80 group-hover/frame:opacity-95 transition-opacity" />
                    <span className="absolute bottom-2 left-2.5 right-2.5 text-left text-[11px] font-semibold text-white truncate">
                      {entry.title}
                    </span>
                  </button>
                ))}
              </div>

              {/* Track 2 — Right */}
              <div className="animate-kinetic-right flex gap-3">
                {rowB.map(({ entry, photo, idx }, i) => (
                  <button
                    key={`rowB-${entry.id}-${idx}-${i}`}
                    type="button"
                    onClick={() => setGalleryState({ entry, index: idx })}
                    className="relative flex-shrink-0 w-44 sm:w-52 h-28 sm:h-32 rounded-2xl overflow-hidden border border-border/70 group/frame cursor-pointer hover:scale-[1.03] transition-transform duration-300"
                  >
                    <img
                      src={safeUrl(photo.src)}
                      alt={photo.caption}
                      loading="lazy"
                      decoding="async"
                      className={`w-full h-full object-cover ${photo.objectPosition || "object-center"}`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-80 group-hover/frame:opacity-95 transition-opacity" />
                    <span className="absolute bottom-2 left-2.5 right-2.5 text-left text-[11px] font-semibold text-white truncate">
                      {photo.caption}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Fullscreen Interactive Photo Album Lightbox */}
      <Dialog open={Boolean(galleryState)} onOpenChange={(open) => !open && setGalleryState(null)}>
        <DialogContent className="max-w-5xl w-[95vw] max-h-[92vh] overflow-y-auto p-4 sm:p-6 bg-card border border-border rounded-3xl">
          {galleryState && (
            <>
              <DialogHeader className="pr-8 text-left">
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-accent/10 text-accent border border-accent/20">
                    <Award className="w-3 h-3" />
                    {galleryState.entry.highlightBadge}
                  </span>
                  <span className="text-xs font-semibold text-muted-foreground tabular-nums">
                    {galleryState.index + 1} / {galleryState.entry.photos.length}
                  </span>
                </div>
                <DialogTitle className="text-lg sm:text-2xl font-bold text-foreground">
                  {galleryState.entry.title}
                </DialogTitle>
                <p className="text-xs sm:text-sm text-muted-foreground">
                  {galleryState.entry.photos[galleryState.index]?.caption}
                </p>
              </DialogHeader>

              <div className="relative mt-2 rounded-2xl overflow-hidden bg-slate-950 border border-border flex items-center justify-center min-h-[280px] sm:min-h-[420px]">
                <img
                  src={safeUrl(galleryState.entry.photos[galleryState.index].src)}
                  alt={galleryState.entry.photos[galleryState.index].caption}
                  className="max-h-[60vh] w-auto max-w-full object-contain"
                />

                {galleryState.entry.photos.length > 1 && (
                  <>
                    <button
                      type="button"
                      aria-label="Previous photo"
                      onClick={() =>
                        setGalleryState((prev) =>
                          prev
                            ? {
                                ...prev,
                                index: (prev.index - 1 + prev.entry.photos.length) % prev.entry.photos.length,
                              }
                            : null
                        )
                      }
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/65 hover:bg-black/85 text-white flex items-center justify-center border border-white/15 transition-colors"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      aria-label="Next photo"
                      onClick={() =>
                        setGalleryState((prev) =>
                          prev ? { ...prev, index: (prev.index + 1) % prev.entry.photos.length } : null
                        )
                      }
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/65 hover:bg-black/85 text-white flex items-center justify-center border border-white/15 transition-colors"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </>
                )}
              </div>

              {galleryState.entry.photos.length > 1 && (
                <div className="flex gap-2 overflow-x-auto pt-2 pb-1">
                  {galleryState.entry.photos.map((photo, idx) => (
                    <button
                      key={photo.src}
                      type="button"
                      onClick={() => setGalleryState((prev) => (prev ? { ...prev, index: idx } : null))}
                      className={`relative flex-shrink-0 w-16 h-16 sm:w-20 sm:h-16 rounded-lg overflow-hidden border-2 transition-all ${
                        idx === galleryState.index
                          ? "border-accent ring-2 ring-accent/30 scale-[1.03]"
                          : "border-transparent opacity-65 hover:opacity-100"
                      }`}
                    >
                      <img
                        src={safeUrl(photo.src)}
                        alt={photo.caption}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Certificate Lightbox Modal */}
      <Dialog open={Boolean(certPreview)} onOpenChange={(open) => !open && setCertPreview(null)}>
        <DialogContent className="max-w-4xl w-[94vw] max-h-[90vh] overflow-y-auto p-4 sm:p-6 bg-card border border-border rounded-3xl">
          {certPreview && (
            <>
              <DialogHeader className="pr-8 text-left">
                <DialogTitle className="text-lg sm:text-xl font-bold text-foreground">
                  {certPreview.title}
                </DialogTitle>
              </DialogHeader>
              <div className="mt-3 rounded-2xl overflow-hidden border border-border bg-secondary/40 flex items-center justify-center p-2">
                <img
                  src={safeUrl(certPreview.src)}
                  alt={certPreview.title}
                  className="max-h-[66vh] w-auto object-contain rounded-xl"
                />
              </div>
              <div className="mt-4 flex justify-end">
                <a href={safeUrl(certPreview.originalUrl)} target="_blank" rel="noopener noreferrer">
                  <Button size="sm" className="rounded-full gap-2 px-5 font-semibold">
                    Open Original Document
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

export default Achievements;
