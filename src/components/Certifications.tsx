import { useState } from "react";
import { Award, Calendar, ExternalLink, FileCheck2, ShieldCheck } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { useTiltCard } from "@/hooks/useTiltCard";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

interface CertificationItem {
  id: string;
  issuer: string;
  badgeSubtitle: string;
  title: string;
  description: string;
  completionDate: string;
  credentialId: string;
  credentialUrl: string;
  previewImage?: string;
  accentColor: string;
}

const certifications: CertificationItem[] = [
  {
    id: "ibm-llm",
    issuer: "IBM",
    badgeSubtitle: "IBM SkillsBuild · Verified Credential",
    title: "Introduction to Large Language Models",
    description: "Exploring the fundamentals, capabilities, and applications of large language models.",
    completionDate: "Verified Credential · 2026",
    credentialId: "ALM-COURSE_4058915 · Learner 5401124REG",
    credentialUrl:
      "https://skills.yourlearning.ibm.com/certificate/share/eb6e003de3ewogICJvYmplY3RJZCIgOiAiQUxNLUNPVVJTRV80MDU4OTE1IiwKICAibGVhcm5lckNOVU0iIDogIjU0MDExMjRSRUciLAogICJvYmplY3RUeXBlIiA6ICJBQ1RJVklUWSIKfQf125b416f6-10",
    accentColor: "#2563eb",
  },
  {
    id: "cisco-python",
    issuer: "Cisco",
    badgeSubtitle: "Cisco Networking Academy × OpenEDG Python Institute",
    title: "Python Essentials",
    description: "Foundational Python programming and software development concepts.",
    completionDate: "Issued Jan 22, 2026",
    credentialId: "50fa2196-4520-4567-acec-0c1849f53af1",
    credentialUrl:
      "https://www.credly.com/badges/50fa2196-4520-4567-acec-0c1849f53af1/linked_in?t=t99yk7",
    previewImage: "/certificates/cisco-python.jpg",
    accentColor: "#0891b2",
  },
  {
    id: "thinknext-ai",
    issuer: "ThinkNEXT",
    badgeSubtitle: "ThinkNEXT Technologies Pvt. Ltd. · ISO Certified",
    title: "Basics of Artificial Intelligence",
    description: "Introduction to AI concepts and applications.",
    completionDate: "Issued Sep 23, 2025",
    credentialId: "34677670030293 · Grade A",
    credentialUrl:
      "https://media.licdn.com/dms/image/v2/D4D2DAQGck4hSqw1IXg/profile-treasury-image-shrink_1920_1920/B4DZ7caz5oI0Ac-/0/1781814476692?e=1797706800&v=beta&t=rZdm29iDvRtbsTuBd1hD71zcEJqxdBa65Eap0_RPVRI",
    previewImage: "/certificates/thinknext-ai.jpg",
    accentColor: "#10b981",
  },
];

const CertificationCard = ({
  cert,
  index,
  isVisible,
  onPreview,
}: {
  cert: CertificationItem;
  index: number;
  isVisible: boolean;
  onPreview: (cert: CertificationItem) => void;
}) => {
  const tilt = useTiltCard(6);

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
      className={`glass-card group foil-sweep rounded-3xl p-6 flex flex-col justify-between gap-5 relative overflow-hidden ${
        isVisible ? `scroll-animate scroll-animate-delay-${Math.min(index + 1, 4)}` : "opacity-0"
      }`}
    >
      <div className="card-spotlight" ref={tilt.spotRef} />

      {/* Top accent beam */}
      <div
        className="absolute inset-x-0 top-0 h-[2.5px] z-20"
        style={{ background: `linear-gradient(90deg, transparent, ${cert.accentColor}, transparent)` }}
      />

      <div className="space-y-4">
        <div className="flex items-center justify-between gap-2">
          <span
            className="clay-well inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border"
            style={{
              color: cert.accentColor,
              borderColor: `${cert.accentColor}30`,
            }}
          >
            <Award className="w-3.5 h-3.5" />
            {cert.issuer}
          </span>

          <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground font-semibold">
            <Calendar className="w-3.5 h-3.5" />
            {cert.completionDate}
          </span>
        </div>

        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground mb-1">
            {cert.badgeSubtitle}
          </p>
          <h3 className="text-xl font-bold text-foreground leading-snug group-hover:text-accent transition-colors">
            {cert.title}
          </h3>
          <p className="text-sm text-muted-foreground leading-relaxed mt-2">
            {cert.description}
          </p>
        </div>

        {/* Certificate Thumbnail Preview if present */}
        {cert.previewImage && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onPreview(cert);
            }}
            className="w-full rounded-2xl overflow-hidden border border-border/70 bg-secondary/40 h-32 group/img relative cursor-pointer"
          >
            <img
              src={cert.previewImage}
              alt={`${cert.issuer} ${cert.title}`}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover object-top transition-transform duration-500 group-hover/img:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent flex items-end justify-end p-2">
              <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-black/70 text-white backdrop-blur-sm">
                Click to Expand
              </span>
            </div>
          </button>
        )}

        <div className="p-3 rounded-xl bg-secondary/65 border border-border/80 flex items-center gap-2 text-xs">
          <ShieldCheck className="w-4 h-4 text-accent flex-shrink-0" />
          <span className="text-muted-foreground truncate font-medium" title={cert.credentialId}>
            Credential ID: {cert.credentialId}
          </span>
        </div>
      </div>

      <div className="pt-3.5 border-t border-border/60 flex flex-wrap items-center gap-2">
        <a
          href={cert.credentialUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          className="flex-1"
        >
          <Button
            size="sm"
            className="w-full rounded-full gap-1.5 text-xs font-semibold bg-foreground text-background hover:opacity-90"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            Verify Credential
          </Button>
        </a>

        {cert.previewImage && (
          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={(e) => {
              e.stopPropagation();
              onPreview(cert);
            }}
            className="rounded-full gap-1.5 px-4 text-xs font-semibold border-border bg-card/60"
          >
            <FileCheck2 className="w-3.5 h-3.5 text-accent" />
            View
          </Button>
        )}
      </div>
    </article>
  );
};

const Certifications = () => {
  const { ref, isVisible } = useScrollAnimation();
  const [previewCert, setPreviewCert] = useState<CertificationItem | null>(null);

  return (
    <section id="certifications" ref={ref} className="py-20 sm:py-24 bg-transparent relative overflow-hidden">
      <div className="aurora-bg" aria-hidden />
      <div className="max-w-7xl mx-auto px-5 sm:px-6 relative z-10">
        <div className={`max-w-3xl mb-12 sm:mb-14 ${isVisible ? "scroll-animate" : "opacity-0"}`}>
          <span className="eyebrow">Continuous Learning</span>
          <h2 className="display-heading text-4xl sm:text-5xl md:text-6xl font-bold mt-4 tracking-tight">
            Learning. Experimenting. Improving.
          </h2>
          <p className="text-muted-foreground text-base sm:text-lg mt-3 leading-relaxed">
            Verified credentials in Large Language Models, Python programming, and foundational Artificial Intelligence.
          </p>
          <div className="section-rule mt-8 max-w-md" />
        </div>

        <div className="grid md:grid-cols-3 gap-6 sm:gap-7">
          {certifications.map((cert, idx) => (
            <CertificationCard
              key={cert.id}
              cert={cert}
              index={idx}
              isVisible={isVisible}
              onPreview={setPreviewCert}
            />
          ))}
        </div>
      </div>

      {/* Expanded Certificate Lightbox Modal */}
      <Dialog open={Boolean(previewCert)} onOpenChange={(open) => !open && setPreviewCert(null)}>
        <DialogContent className="max-w-4xl w-[94vw] max-h-[90vh] overflow-y-auto p-4 sm:p-6 bg-card border border-border rounded-3xl">
          {previewCert && (
            <>
              <DialogHeader className="pr-8 text-left">
                <DialogTitle className="text-lg sm:text-xl font-bold text-foreground">
                  {previewCert.issuer} — {previewCert.title}
                </DialogTitle>
                <p className="text-xs sm:text-sm text-muted-foreground">
                  {previewCert.completionDate} · Credential ID: {previewCert.credentialId}
                </p>
              </DialogHeader>
              {previewCert.previewImage && (
                <div className="mt-3 rounded-2xl overflow-hidden border border-border bg-secondary/40 p-2 flex items-center justify-center">
                  <img
                    src={previewCert.previewImage}
                    alt={`${previewCert.issuer} ${previewCert.title} certificate`}
                    className="max-h-[65vh] w-auto object-contain rounded-xl"
                  />
                </div>
              )}
              <div className="mt-4 flex justify-end">
                <a href={previewCert.credentialUrl} target="_blank" rel="noopener noreferrer">
                  <Button size="sm" className="rounded-full gap-2 px-5 font-semibold">
                    <ExternalLink className="w-3.5 h-3.5" />
                    Open Official Credential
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

export default Certifications;
