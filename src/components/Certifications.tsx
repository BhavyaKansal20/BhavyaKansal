import { useState } from "react";
import { Award, Calendar, ExternalLink, FileCheck2, ShieldCheck } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

interface CertificationItem {
  id: string;
  issuer: string;
  title: string;
  description: string;
  completionDate: string;
  credentialId: string;
  credentialUrl: string;
  previewImage?: string;
  accentClass: string;
  badgeText: string;
}

const certifications: CertificationItem[] = [
  {
    id: "ibm-llm",
    issuer: "IBM",
    badgeText: "IBM SkillsBuild",
    title: "Introduction to Large Language Models",
    description:
      "Exploring the fundamentals, capabilities, and applications of large language models.",
    completionDate: "Verified Credential · 2026",
    credentialId: "ALM-COURSE_4058915 · Learner 5401124REG",
    credentialUrl:
      "https://skills.yourlearning.ibm.com/certificate/share/eb6e003de3ewogICJvYmplY3RJZCIgOiAiQUxNLUNPVVJTRV80MDU4OTE1IiwKICAibGVhcm5lckNOVU0iIDogIjU0MDExMjRSRUciLAogICJvYmplY3RUeXBlIiA6ICJBQ1RJVklUWSIKfQf125b416f6-10",
    accentClass: "bg-blue-500/10 text-blue-700 dark:text-blue-300 border-blue-500/25",
  },
  {
    id: "cisco-python",
    issuer: "Cisco",
    badgeText: "Cisco Networking Academy",
    title: "Python Essentials",
    description:
      "Foundational Python programming and software development concepts.",
    completionDate: "Issued Jan 22, 2026",
    credentialId: "50fa2196-4520-4567-acec-0c1849f53af1",
    credentialUrl:
      "https://www.credly.com/badges/50fa2196-4520-4567-acec-0c1849f53af1/linked_in?t=t99yk7",
    previewImage: "/certificates/cisco-python.jpg",
    accentClass: "bg-cyan-500/10 text-cyan-700 dark:text-cyan-300 border-cyan-500/25",
  },
  {
    id: "thinknext-ai",
    issuer: "ThinkNEXT",
    badgeText: "ThinkNEXT Technologies",
    title: "Basics of Artificial Intelligence",
    description:
      "Introduction to AI concepts and applications.",
    completionDate: "Issued Sep 23, 2025",
    credentialId: "34677670030293 · Grade A",
    credentialUrl:
      "https://media.licdn.com/dms/image/v2/D4D2DAQGck4hSqw1IXg/profile-treasury-image-shrink_1920_1920/B4DZ7caz5oI0Ac-/0/1781814476692?e=1797706800&v=beta&t=rZdm29iDvRtbsTuBd1hD71zcEJqxdBa65Eap0_RPVRI",
    previewImage: "/certificates/thinknext-ai.jpg",
    accentClass: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/25",
  },
];

const Certifications = () => {
  const { ref, isVisible } = useScrollAnimation();
  const [previewCert, setPreviewCert] = useState<CertificationItem | null>(null);

  return (
    <section id="certifications" ref={ref} className="py-16 sm:py-24 relative">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 relative z-10">
        {/* Header */}
        <div className={`max-w-3xl mb-12 sm:mb-14 ${isVisible ? "scroll-animate" : "opacity-0"}`}>
          <span className="eyebrow">Continuous Learning</span>
          <h2 className="display-heading text-3xl sm:text-5xl font-extrabold mt-4 tracking-tight">
            Learning. Experimenting. Improving.
          </h2>
          <p className="text-muted-foreground text-base sm:text-lg mt-3 leading-relaxed">
            Industry-recognized credentials in Large Language Models, Python engineering, and core AI foundations.
          </p>
        </div>

        {/* Certifications Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {certifications.map((cert) => (
            <article
              key={cert.id}
              className="surface-card rounded-2xl p-6 flex flex-col justify-between gap-5"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${cert.accentClass}`}
                  >
                    <Award className="w-3.5 h-3.5" />
                    {cert.issuer}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono text-muted-foreground">
                    <Calendar className="w-3.5 h-3.5" />
                    {cert.completionDate}
                  </span>
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1">
                    {cert.badgeText}
                  </p>
                  <h3 className="text-xl font-bold text-foreground leading-snug">
                    {cert.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mt-2">
                    {cert.description}
                  </p>
                </div>

                <div className="p-3 rounded-xl bg-secondary/60 border border-border/80 flex items-center gap-2 text-xs">
                  <ShieldCheck className="w-4 h-4 text-accent flex-shrink-0" />
                  <span className="font-mono text-muted-foreground truncate" title={cert.credentialId}>
                    ID: {cert.credentialId}
                  </span>
                </div>
              </div>

              <div className="pt-3 border-t border-border/70 flex flex-wrap items-center gap-2">
                <a
                  href={cert.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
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
                    onClick={() => setPreviewCert(cert)}
                    className="rounded-full gap-1.5 px-3.5 text-xs font-semibold border-border"
                  >
                    <FileCheck2 className="w-3.5 h-3.5 text-accent" />
                    View
                  </Button>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Expanded Certificate Preview Modal */}
      <Dialog open={Boolean(previewCert)} onOpenChange={(open) => !open && setPreviewCert(null)}>
        <DialogContent className="max-w-4xl w-[94vw] max-h-[90vh] overflow-y-auto p-4 sm:p-6 bg-card border border-border rounded-2xl">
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
                <div className="mt-3 rounded-xl overflow-hidden border border-border bg-secondary/30 p-2 flex items-center justify-center">
                  <img
                    src={previewCert.previewImage}
                    alt={`${previewCert.issuer} ${previewCert.title} certificate`}
                    className="max-h-[65vh] w-auto object-contain rounded-lg"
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
