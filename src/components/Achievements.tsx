import { useEffect, useState } from "react";
import { Award, ChevronLeft, ChevronRight, FileCheck2, Images, Sparkles, Trophy, Building2 } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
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
    subtitle: "2× Second Runner-Up & Organizer Volunteer · Smart India Hackathon Initiatives",
    highlightBadge: "2× Second Runner-Up",
    description:
      "Recognized as organizer volunteer for Internal Smart India Hackathon selection initiatives alongside securing 2× Second Runner-Up honors at Thapar Institute.",
    photos: [
      {
        src: "/SIH photos/WhatsApp Image 2026-12-12 at 23.32.55 (1).jpeg",
        caption: "Volunteering & organizing Thapar Internal SIH 2026 under CSED Department",
        objectPosition: "object-[50%_42%]",
      },
      {
        src: "/SIH photos/WhatsApp Image 2026-12-12 at 23.32.55 (2).jpeg",
        caption: "Official Organizer Volunteer ID — Thapar Internal SIH 2026 (CSED)",
        objectPosition: "object-center",
      },
      {
        src: "/certificates/tpc hackathon.jpg",
        caption: "Internal Hackathon 2025 — 3rd Position / 2nd Runner-Up Official Certificate",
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
    title: "IIT Ropar × NIELIT Ropar Research Internship",
    subtitle: "6-Month Applied AI & ML Industrial Research · Grade S (90/100)",
    highlightBadge: "26 Weeks · Grade S",
    description:
      "Completed a six-month research internship focused on applied AI, machine learning, and research-oriented development.",
    photos: [
      {
        src: "/IITR Photos/WhatsApp Image 2026-12-12 at 23.42.10.jpeg",
        caption: "At the IIT Ropar main entrance gate during the six-month research term",
        objectPosition: "object-center",
      },
      {
        src: "/IITR Photos/WhatsApp Image 2026-12-12 at 23.42.10 (3).jpeg",
        caption: "With fellow researchers and interns at IIT Ropar Research Scholars showcase wall",
        objectPosition: "object-center",
      },
      {
        src: "/IITR Photos/WhatsApp Image 2026-12-12 at 23.42.10 (2).jpeg",
        caption: "Developing applied AI and computer vision workflows at IIT Ropar AI Lab",
        objectPosition: "object-[50%_35%]",
      },
      {
        src: "/IITR Photos/WhatsApp Image 2026-12-12 at 23.42.10 (1).jpeg",
        caption: "Indian Institute of Technology Ropar campus landmark during internship",
        objectPosition: "object-[50%_62%]",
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
    subtitle: "Organized by Indian Govt | Ministry of Education | MeitY",
    highlightBadge: "VIP Guest Delegate",
    description:
      "Participated as a Special Invite VIP guest delegate at the AI Impact Summit 2026 in New Delhi, engaging with developments across India's sovereign AI, cloud, and deep-tech ecosystem.",
    photos: [
      {
        src: "/AI Impact photos/WhatsApp Image 2026-12-09 at 13.08.53.jpeg",
        caption: "At the Google × AI Impact Summit Pavilion in New Delhi",
        objectPosition: "object-[50%_38%]",
      },
      {
        src: "/AI Impact photos/WhatsApp Image 2026-12-12 at 23.48.32 (2).jpeg",
        caption: "Attending India AI Impact Expo 2026 as Special Invite VIP delegate",
      },
      {
        src: "/AI Impact photos/WhatsApp Image 2026-12-12 at 23.48.31.jpeg",
        caption: "Main Plenary Stage at AI Impact Summit India 2026",
      },
      {
        src: "/AI Impact photos/WhatsApp Image 2026-12-12 at 23.48.32 (1).jpeg",
        caption: "Bharat Mandapam international flags courtyard — India AI Impact Summit 2026",
      },
      {
        src: "/AI Impact photos/WhatsApp Image 2026-12-12 at 23.48.32.jpeg",
        caption: "Pax Silica — Securing the Silicon Supply Chain ministerial session",
      },
      {
        src: "/AI Impact photos/WhatsApp Image 2026-12-12 at 23.48.30 (1).jpeg",
        caption: "Welfare for All, Happiness of All — AI Impact Summit India 2026 installation",
      },
      {
        src: "/AI Impact photos/WhatsApp Image 2026-12-09 at 13.09.29.jpeg",
        caption: "Exploring Sovereign AI & cloud infrastructure booths across the summit exhibition",
      },
      {
        src: "/AI Impact photos/WhatsApp Image 2026-12-09 at 13.09.29 (1).jpeg",
        caption: "Cybersecurity & AI enterprise infrastructure showcases at the Summit",
      },
      {
        src: "/AI Impact photos/WhatsApp Image 2026-12-09 at 13.09.29 (2).jpeg",
        caption: "Made in Bharat Sovereign AI & Voice Agent exhibition floor",
      },
      {
        src: "/AI Impact photos/WhatsApp Image 2026-12-12 at 23.48.30.jpeg",
        caption: "Panchtatva architectural hall at Bharat Mandapam Summit venue",
      },
    ],
  },
  {
    id: "convergence-india",
    group: "Professional Exposure",
    title: "Convergence India Expo 2026",
    subtitle: "Technology & Innovation Exposure · Startup Hub Expo",
    highlightBadge: "VIP Guest Delegate",
    description:
      "Participated as a VIP guest delegate in the technology exhibition ecosystem, exploring developments across emerging technologies, hardware, and deep-tech innovation.",
    photos: [
      {
        src: "/Convergence photos/WhatsApp Image 2026-12-13 at 00.07.05.jpeg",
        caption: "33rd Convergence India Expo & Startup Hub Entrance — Hall 5",
        objectPosition: "object-[50%_58%]",
      },
      {
        src: "/Convergence photos/WhatsApp Image 2026-12-13 at 00.07.05 (2).jpeg",
        caption: "Global technology & smart infrastructure pavilions at Convergence India Expo",
      },
      {
        src: "/Convergence photos/WhatsApp Image 2026-12-13 at 00.07.05 (3).jpeg",
        caption: "Startup Hub Expo founder & innovation panel discussion",
      },
      {
        src: "/Convergence photos/WhatsApp Image 2026-12-13 at 00.07.04.jpeg",
        caption: "Mobility, deep-tech, and hardware showcases across the Convergence India floor",
      },
      {
        src: "/Convergence photos/WhatsApp Image 2026-12-13 at 00.07.05 (1).jpeg",
        caption: "Networking and engaging with founders and attendees at Startup Hub",
      },
    ],
  },
];

type GroupFilter = "All" | "Milestones & Honors" | "Professional Exposure";

const Achievements = () => {
  const { ref, isVisible } = useScrollAnimation();
  const [groupFilter, setGroupFilter] = useState<GroupFilter>("All");
  const [galleryState, setGalleryState] = useState<{ entry: MilestoneEntry; index: number } | null>(null);

  const visibleEntries = milestoneEntries.filter(
    (item) => groupFilter === "All" || item.group === groupFilter
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!galleryState) return;
      if (e.key === "ArrowRight") {
        setGalleryState((prev) =>
          prev ? { ...prev, index: (prev.index + 1) % prev.entry.photos.length } : null
        );
      } else if (e.key === "ArrowLeft") {
        setGalleryState((prev) =>
          prev
            ? { ...prev, index: (prev.index - 1 + prev.entry.photos.length) % prev.entry.photos.length }
            : null
        );
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [galleryState]);

  const openPhoto = (entry: MilestoneEntry, index = 0) => {
    setGalleryState({ entry, index });
  };

  return (
    <section id="achievements" ref={ref} className="py-16 sm:py-24 relative">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 relative z-10">
        {/* Section Header */}
        <div className={`mb-10 sm:mb-14 ${isVisible ? "scroll-animate" : "opacity-0"}`}>
          <span className="eyebrow">Milestones</span>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mt-4">
            <div>
              <h2 className="display-heading text-3xl sm:text-5xl font-extrabold tracking-tight">
                Recognition Along the Journey.
              </h2>
              <p className="text-muted-foreground text-base sm:text-lg mt-3 max-w-2xl">
                Hackathon honors, national research training, and VIP delegate exposure across India's flagship AI and deep-tech summits.
              </p>
            </div>

            <div className="flex overflow-x-auto pb-1">
              <div className="inline-flex items-center bg-secondary/80 rounded-full p-1 border border-border min-w-max gap-1">
                {(["All", "Milestones & Honors", "Professional Exposure"] as GroupFilter[]).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setGroupFilter(tab)}
                    className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition-all whitespace-nowrap ${
                      groupFilter === tab
                        ? "bg-foreground text-background shadow-sm"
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

        {/* Showcase Exhibition Grid */}
        <div className="grid lg:grid-cols-2 gap-6 sm:gap-8">
          {visibleEntries.map((entry) => {
            const cover = entry.photos[0];
            const thumbs = entry.photos.slice(1, 4);
            const remainingCount = Math.max(0, entry.photos.length - 4);
            const isExposure = entry.group === "Professional Exposure";

            return (
              <article key={entry.id} className="surface-card rounded-3xl overflow-hidden flex flex-col">
                {/* Interactive Multi-Photo Collage Header */}
                <div className="p-3 pb-0">
                  <div className="grid grid-cols-12 gap-2 h-56 sm:h-64 rounded-2xl overflow-hidden bg-slate-900">
                    {/* Primary Featured Photo */}
                    <button
                      type="button"
                      onClick={() => openPhoto(entry, 0)}
                      className={`${thumbs.length > 0 ? "col-span-8" : "col-span-12"} relative h-full min-h-0 w-full overflow-hidden group cursor-pointer focus:outline-none`}
                      aria-label={`Open gallery for ${entry.title}`}
                    >
                      <img
                        src={safeUrl(cover.src)}
                        alt={cover.caption}
                        loading="lazy"
                        decoding="async"
                        className={`absolute inset-0 w-full h-full object-cover ${cover.objectPosition ?? "object-center"} transition-transform duration-500 group-hover:scale-105`}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/20 pointer-events-none" />
                      <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-black/70 backdrop-blur-md text-white border border-white/15">
                        {isExposure ? <Building2 className="w-3 h-3 text-cyan-400" /> : <Trophy className="w-3 h-3 text-amber-400" />}
                        {entry.group}
                      </span>
                    </button>

                    {/* Side Photo Strip */}
                    {thumbs.length > 0 && (
                      <div
                        className={`col-span-4 grid gap-2 h-full min-h-0 ${
                          thumbs.length === 1
                            ? "grid-rows-1"
                            : thumbs.length === 2
                            ? "grid-rows-2"
                            : "grid-rows-3"
                        }`}
                      >
                        {thumbs.map((photo, tIdx) => {
                          const realIndex = tIdx + 1;
                          const isLastThumbWithMore = tIdx === thumbs.length - 1 && remainingCount > 0;
                          return (
                            <button
                              key={photo.src}
                              type="button"
                              onClick={() => openPhoto(entry, realIndex)}
                              className="relative w-full h-full min-h-0 overflow-hidden group cursor-pointer focus:outline-none bg-slate-800"
                              aria-label={`View photo ${realIndex + 1} of ${entry.title}`}
                            >
                              <img
                                src={safeUrl(photo.src)}
                                alt={photo.caption}
                                loading="lazy"
                                decoding="async"
                                className={`absolute inset-0 w-full h-full object-cover ${photo.objectPosition ?? "object-center"} transition-transform duration-500 group-hover:scale-110`}
                              />
                              {isLastThumbWithMore && (
                                <div className="absolute inset-0 bg-black/65 backdrop-blur-[1px] flex items-center justify-center text-white text-xs sm:text-sm font-bold">
                                  +{remainingCount} more
                                </div>
                              )}
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>

                {/* Details */}
                <div className="p-5 sm:p-6 flex flex-col flex-1 justify-between gap-4">
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-accent/10 text-accent border border-accent/25">
                        <Sparkles className="w-3 h-3" />
                        {entry.highlightBadge}
                      </span>
                      <span className="text-xs font-mono text-muted-foreground">
                        {entry.photos.length} Photos
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-foreground leading-snug">{entry.title}</h3>
                    <p className="text-xs sm:text-sm font-medium text-muted-foreground">{entry.subtitle}</p>
                    <p className="text-sm text-muted-foreground leading-relaxed pt-1">{entry.description}</p>
                  </div>

                  {/* Card Footer */}
                  <div className="pt-3.5 border-t border-border/70 flex flex-wrap items-center gap-2.5">
                    <Button
                      type="button"
                      size="sm"
                      onClick={() => openPhoto(entry, 0)}
                      className="rounded-full gap-2 px-4 text-xs font-semibold bg-foreground text-background hover:opacity-90"
                    >
                      <Images className="w-3.5 h-3.5" />
                      View Photos ({entry.photos.length})
                    </Button>

                    {entry.certificate && (
                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        onClick={() => {
                          const certIndex = entry.photos.findIndex((p) => p.src === entry.certificate!.src);
                          openPhoto(entry, certIndex >= 0 ? certIndex : 0);
                        }}
                        className="rounded-full gap-1.5 px-4 text-xs font-semibold border-border"
                      >
                        <FileCheck2 className="w-3.5 h-3.5 text-accent" />
                        {entry.certificate.label}
                      </Button>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Interactive Photo Gallery Lightbox */}
      <Dialog open={Boolean(galleryState)} onOpenChange={(open) => !open && setGalleryState(null)}>
        <DialogContent className="max-w-5xl w-[95vw] max-h-[92vh] overflow-y-auto p-4 sm:p-6 bg-card border border-border rounded-2xl">
          {galleryState && (
            <>
              <DialogHeader className="pr-8 text-left">
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-accent/10 text-accent border border-accent/20">
                    <Award className="w-3 h-3" />
                    {galleryState.entry.highlightBadge}
                  </span>
                  <span className="text-xs font-mono text-muted-foreground">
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

              {/* Main Stage */}
              <div className="relative mt-2 rounded-xl overflow-hidden bg-slate-950 border border-border flex items-center justify-center min-h-[280px] sm:min-h-[420px]">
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

              {/* Thumbnail Strip */}
              {galleryState.entry.photos.length > 1 && (
                <div className="flex gap-2 overflow-x-auto pt-2 pb-1">
                  {galleryState.entry.photos.map((photo, idx) => (
                    <button
                      key={photo.src}
                      type="button"
                      onClick={() => setGalleryState((prev) => (prev ? { ...prev, index: idx } : null))}
                      className={`relative flex-shrink-0 w-16 h-16 sm:w-20 sm:h-16 rounded-lg overflow-hidden border-2 transition-all ${
                        idx === galleryState.index
                          ? "border-accent ring-2 ring-accent/30 scale-[1.02]"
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
    </section>
  );
};

export default Achievements;
