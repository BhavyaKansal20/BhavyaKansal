import { Link } from "react-router-dom";
import { Github, Linkedin, ArrowUp, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

const Footer = () => {
  const scrollToTop = () => {
    const ua = navigator.userAgent || "";
    const isChromeLike = /(Chrome|CriOS)/.test(ua) && !/(Edg|OPR|Opera)/.test(ua);
    const isMobileUA = /Mobi|Android|iPhone|iPad|iPod/i.test(ua);
    const behavior = isChromeLike && !isMobileUA ? "auto" : "smooth";
    window.scrollTo({ top: 0, behavior });
  };

  return (
    <footer
      className="bg-[#0a0a0a] pt-14 sm:pt-16 pb-24 relative overflow-hidden isolate"
      style={{
        transform: "translate3d(0, 0, 0)",
        WebkitTransform: "translate3d(0, 0, 0)"
      }}
    >
      {/* Decorative gradient blobs */}
      <div
        className="absolute inset-0 overflow-hidden pointer-events-none"
        style={{ transform: "translate3d(0, 0, 0)", WebkitTransform: "translate3d(0, 0, 0)" }}
      >
        <div
          className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full blur-3xl"
          style={{
            backgroundColor: "rgba(34, 211, 238, 0.2)",
            transform: "translate3d(0, 0, 0)",
            willChange: "filter, transform"
          }}
        />
        <div
          className="absolute top-0 left-1/3 w-80 h-80 rounded-full blur-3xl"
          style={{
            backgroundColor: "rgba(52, 211, 153, 0.12)",
            transform: "translate3d(0, 0, 0)",
            willChange: "filter, transform"
          }}
        />
        <div
          className="absolute -bottom-20 right-1/3 w-72 h-72 rounded-full blur-3xl"
          style={{
            backgroundColor: "rgba(59, 130, 246, 0.18)",
            transform: "translate3d(0, 0, 0)",
            willChange: "filter, transform"
          }}
        />
        <div
          className="absolute -bottom-24 -right-24 w-96 h-96 rounded-full blur-3xl"
          style={{
            backgroundColor: "rgba(236, 72, 153, 0.16)",
            transform: "translate3d(0, 0, 0)",
            willChange: "filter, transform"
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Left Column */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-white">bhavyakansal.dev</h3>
            <p className="text-gray-400" style={{ textAlign: "justify" }}>
              Multidisciplinary AI Researcher &amp; Developer building Generative AI, healthcare intelligence, computer vision, robotics, and agentic systems.
            </p>
            <div className="flex gap-3">
              <a
                href="https://www.linkedin.com/in/kansal20"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-all"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="https://github.com/BhavyaKansal20"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-all"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href="mailto:kansalbhavya27@gmail.com"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-all"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Middle Column - Navigation */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-white">Navigation</h4>
            <nav className="grid grid-cols-2 gap-y-2 gap-x-6">
              <a href="/" className="block text-gray-400 hover:text-white transition-colors">Home</a>
              <a href="#about" className="block text-gray-400 hover:text-white transition-colors">About</a>
              <a href="#research" className="block text-gray-400 hover:text-white transition-colors">Research</a>
              <a href="#timeline" className="block text-gray-400 hover:text-white transition-colors">Experience</a>
              <a href="#projects" className="block text-gray-400 hover:text-white transition-colors">Projects</a>
              <a href="#achievements" className="block text-gray-400 hover:text-white transition-colors">Milestones</a>
              <a href="#certifications" className="block text-gray-400 hover:text-white transition-colors">Certifications</a>
              <a href="#coding" className="block text-gray-400 hover:text-white transition-colors">Coding Stats</a>
              <a href="#faq" className="block text-gray-400 hover:text-white transition-colors">FAQs</a>
              <a href="#contact" className="block text-gray-400 hover:text-white transition-colors">Contact</a>
            </nav>
          </div>

          {/* Right Column - CTA glass */}
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all" />
            <div className="relative bg-white/5 backdrop-blur-xl rounded-2xl p-6 space-y-4 border border-white/10">
              <h4 className="text-xl font-semibold text-white">Let's talk</h4>
              <p className="text-gray-400 text-sm">
                Open for AI/ML internships, research collaborations, and deep-tech product building.
              </p>
              <div className="space-y-2">
                <a
                  href="mailto:kansalbhavya27@gmail.com"
                  className="text-sm text-white hover:text-blue-400 flex items-center gap-2 transition-colors"
                >
                  kansalbhavya27@gmail.com
                  <ArrowUp className="w-4 h-4 rotate-45" />
                </a>
                <a
                  href="mailto:kansalbhavya20@icloud.com"
                  className="text-sm text-gray-400 hover:text-blue-400 flex items-center gap-2 transition-colors"
                >
                  kansalbhavya20@icloud.com
                  <ArrowUp className="w-4 h-4 rotate-45" />
                </a>
              </div>
              <Button
                onClick={scrollToTop}
                variant="outline"
                className="w-full rounded-full bg-white/10 border-white/20 text-white hover:bg-white/20 hover:border-white/30 transition-all"
              >
                Back to top
              </Button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-gray-400">
              © 2026 Bhavya Kansal. All rights reserved.
            </p>
            <div className="flex gap-6 text-xs text-gray-400">
              <span className="flex items-center gap-2">
                <div className="w-2 h-2 min-w-[8px] min-h-[8px] rounded-full bg-green-500 animate-pulse flex-shrink-0" />
                Experience: 1+ Year
              </span>
              <span className="flex items-center gap-2">
                <div className="w-2 h-2 min-w-[8px] min-h-[8px] rounded-full bg-green-500 animate-pulse flex-shrink-0" />
                Projects: 12+
              </span>
              <span className="flex items-center gap-2">
                <div className="w-2 h-2 min-w-[8px] min-h-[8px] rounded-full bg-green-500 animate-pulse flex-shrink-0" />
                AI Systems: 10+
              </span>
            </div>
            <p className="text-sm text-gray-400">
              Maintained by Bhavya Kansal.
            </p>
            <p className="text-xs text-white/70">जय श्री राम 🙏❤️</p>
          </div>

          {/* Command Palette Hint */}
          <div className="mt-6 hidden sm:flex justify-center">
            <div className="inline-flex items-center gap-2 text-xs text-gray-400 bg-white/5 px-4 py-2 rounded-full border border-white/10">
              <span>Press</span>
              <kbd className="px-2 py-1 text-xs font-semibold bg-white/10 border border-white/20 rounded text-white font-mono">
                Ctrl+K
              </kbd>
              <span>to open the AI chatbot</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
