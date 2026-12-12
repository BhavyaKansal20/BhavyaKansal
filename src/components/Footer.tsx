import { Github, Linkedin, ArrowUp, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-slate-950 text-slate-200 py-14 sm:py-16 relative overflow-hidden border-t border-white/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 relative z-10">
        <div className="grid md:grid-cols-3 gap-10 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              bhavya<span className="text-blue-400">kansal.dev</span>
            </h3>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              Multidisciplinary AI researcher and developer building production-ready systems across Generative AI,
              healthcare intelligence, computer vision, and agentic workflows.
            </p>
            <div className="flex gap-2.5 pt-1">
              <a
                href="https://www.linkedin.com/in/kansal20"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
              >
                <Linkedin className="w-4.5 h-4.5" />
              </a>
              <a
                href="https://github.com/BhavyaKansal20"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
              >
                <Github className="w-4.5 h-4.5" />
              </a>
              <a
                href="mailto:kansalbhavya27@gmail.com"
                aria-label="Email"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
              >
                <Mail className="w-4.5 h-4.5" />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-sm uppercase tracking-wider font-bold text-white mb-4">Navigation</h4>
            <nav className="grid grid-cols-2 gap-y-2.5 gap-x-4 text-sm">
              <a href="#hero" className="text-slate-400 hover:text-white transition-colors">Home</a>
              <a href="#about" className="text-slate-400 hover:text-white transition-colors">About</a>
              <a href="#research" className="text-slate-400 hover:text-white transition-colors">Research</a>
              <a href="#timeline" className="text-slate-400 hover:text-white transition-colors">Experience</a>
              <a href="#projects" className="text-slate-400 hover:text-white transition-colors">Projects</a>
              <a href="#achievements" className="text-slate-400 hover:text-white transition-colors">Achievements</a>
              <a href="#certifications" className="text-slate-400 hover:text-white transition-colors">Certifications</a>
              <a href="#coding" className="text-slate-400 hover:text-white transition-colors">Coding Stats</a>
              <a href="#faq" className="text-slate-400 hover:text-white transition-colors">FAQs</a>
              <a href="#contact" className="text-slate-400 hover:text-white transition-colors">Contact</a>
            </nav>
          </div>

          {/* Quick Contact Card */}
          <div className="bg-white/5 rounded-2xl p-6 space-y-4 border border-white/10">
            <h4 className="text-lg font-bold text-white">Let's connect</h4>
            <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
              Open for AI/ML internships, research collaborations, and deep-tech product engineering.
            </p>
            <div className="space-y-1.5 text-sm">
              <a
                href="mailto:kansalbhavya27@gmail.com"
                className="text-white hover:text-blue-400 flex items-center gap-1.5 transition-colors"
              >
                kansalbhavya27@gmail.com
                <ArrowUp className="w-3.5 h-3.5 rotate-45" />
              </a>
              <a
                href="mailto:kansalbhavya20@icloud.com"
                className="text-slate-400 hover:text-blue-400 flex items-center gap-1.5 transition-colors"
              >
                kansalbhavya20@icloud.com
                <ArrowUp className="w-3.5 h-3.5 rotate-45" />
              </a>
            </div>
            <Button
              onClick={scrollToTop}
              variant="outline"
              size="sm"
              className="w-full rounded-full bg-white/10 border-white/15 text-white hover:bg-white/20"
            >
              Back to top
            </Button>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-400">
          <p>© 2026 Bhavya Kansal. All rights reserved.</p>
          <div className="flex flex-wrap justify-center gap-5">
            <span>Experience: 1+ Year</span>
            <span>Projects: 12+</span>
            <span>AI Systems: 10+</span>
          </div>
          <div className="flex items-center gap-4">
            <span>Maintained by Bhavya Kansal</span>
            <span className="text-white/80">जय श्री राम 🙏❤️</span>
          </div>
        </div>

        <div className="mt-6 hidden sm:flex justify-center">
          <button
            type="button"
            onClick={() => window.dispatchEvent(new CustomEvent("open-command-palette"))}
            className="inline-flex items-center gap-2 text-xs text-slate-400 hover:text-white bg-white/5 px-4 py-2 rounded-full border border-white/10 transition-colors"
          >
            <span>Press</span>
            <kbd className="px-2 py-0.5 text-[11px] font-semibold bg-white/10 border border-white/15 rounded text-white font-mono">
              Ctrl+K
            </kbd>
            <span>to open AAGNI AI Assistant</span>
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
