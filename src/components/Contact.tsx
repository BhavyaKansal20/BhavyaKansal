import { Button } from "@/components/ui/button";
import { Mail, MapPin, ArrowRight, Github, Linkedin } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const Contact = () => {
  const { ref: contactRef, isVisible: contactVisible } = useScrollAnimation();

  const contactItems = [
    {
      icon: <Mail className="w-5 h-5 text-accent" />,
      label: "Primary Email",
      value: "kansalbhavya27@gmail.com",
      href: "mailto:kansalbhavya27@gmail.com",
    },
    {
      icon: <Mail className="w-5 h-5 text-accent" />,
      label: "Secondary Email",
      value: "kansalbhavya20@icloud.com",
      href: "mailto:kansalbhavya20@icloud.com",
    },
    {
      icon: <MapPin className="w-5 h-5 text-accent" />,
      label: "Location",
      value: "Patiala, Punjab, India",
      href: undefined,
    },
  ];

  const socials = [
    { icon: <Github className="w-4 h-4" />, label: "GitHub", href: "https://github.com/BhavyaKansal20" },
    { icon: <Linkedin className="w-4 h-4" />, label: "LinkedIn", href: "https://www.linkedin.com/in/kansal20" },
    { label: "Google Dev", href: "https://g.dev/kansalbhavya20" },
  ];

  return (
    <section id="contact" ref={contactRef} className="py-16 sm:py-24 relative">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 relative z-10">
        {/* Header */}
        <div className={`mb-10 sm:mb-14 ${contactVisible ? "scroll-animate" : "opacity-0"}`}>
          <span className="eyebrow">Get in Touch</span>
          <h2 className="display-heading text-3xl sm:text-5xl md:text-6xl font-extrabold mt-4 tracking-tight">
            Let's work together.
          </h2>
          <div className="section-rule mt-6" />
        </div>

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-start">
          {/* Left — contact info */}
          <div className={`space-y-8 ${contactVisible ? "scroll-animate scroll-animate-delay-1" : "opacity-0"}`}>
            <p className="text-base sm:text-lg text-muted-foreground max-w-lg leading-relaxed">
              Whether you want to discuss AI/ML roles, research collaboration, deep-tech product engineering, or
              just say hello — I'm always open to meaningful technical conversations.
            </p>

            <div className="space-y-3.5">
              {contactItems.map((item) => {
                const Inner = (
                  <div className="surface-card flex items-center gap-4 p-4 rounded-2xl hover:border-accent/35">
                    <div className="w-11 h-11 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center flex-shrink-0">
                      {item.icon}
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] text-muted-foreground uppercase tracking-wider font-semibold">
                        {item.label}
                      </p>
                      <p className="font-semibold text-sm sm:text-base text-foreground truncate">{item.value}</p>
                    </div>
                  </div>
                );
                return item.href ? (
                  <a key={item.label} href={item.href} className="block">
                    {Inner}
                  </a>
                ) : (
                  <div key={item.label}>{Inner}</div>
                );
              })}
            </div>

            {/* Socials */}
            <div>
              <p className="text-[11px] text-muted-foreground uppercase tracking-wider mb-3 font-semibold">
                Verified Profiles
              </p>
              <div className="flex flex-wrap gap-2.5">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full surface-card hover:border-accent/40 text-xs sm:text-sm font-semibold text-foreground"
                  >
                    {s.icon}
                    {s.label}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right — Direct Email CTA card */}
          <div
            className={`surface-card rounded-3xl p-7 sm:p-10 text-center relative overflow-hidden ${
              contactVisible ? "scroll-animate scroll-animate-delay-2" : "opacity-0"
            }`}
          >
            <div className="w-16 h-16 rounded-2xl bg-secondary border border-border flex items-center justify-center mx-auto mb-5 shadow-xs">
              <img src="/gmail-icon.png" alt="Email" loading="lazy" className="w-9 h-9 object-contain" />
            </div>

            <h3 className="text-2xl sm:text-3xl font-extrabold text-foreground mb-3">
              Ready to collaborate on AI?
            </h3>
            <p className="text-muted-foreground text-sm sm:text-base max-w-sm mx-auto leading-relaxed">
              Send a direct note regarding AI/ML engineering roles, research initiatives, or product partnerships.
            </p>

            <div className="flex flex-col gap-3 mt-7 max-w-sm mx-auto">
              <a href="mailto:kansalbhavya27@gmail.com" target="_blank" rel="noopener noreferrer">
                <Button
                  size="lg"
                  className="rounded-full gap-2 px-6 py-5.5 text-sm sm:text-base font-semibold w-full bg-foreground text-background hover:opacity-90"
                >
                  Email Primary Address
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </a>
              <a href="mailto:kansalbhavya20@icloud.com" target="_blank" rel="noopener noreferrer">
                <Button
                  size="lg"
                  variant="outline"
                  className="rounded-full gap-2 px-6 py-5.5 text-sm sm:text-base font-semibold w-full border-border"
                >
                  Email Alternate Address
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
