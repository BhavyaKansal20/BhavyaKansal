import { Fragment } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const faqs = [
  {
    question: "Tell me about Bhavya Kansal?",
    answer:
      "I’m a multidisciplinary AI researcher and developer pursuing a B.E. in Data Science & Artificial Intelligence at Thapar Institute of Engineering & Technology. I previously worked as an AI/ML Developer & Research Intern at IIT Ropar × NIELIT Ropar, and I’m also building MultiModex AI.",
  },
  {
    question: "What areas of AI do you work in?",
    answer:
      "My primary interests include Generative AI, Large Language Models (LLMs), Agentic AI, Healthcare AI, Computer Vision, Deep Learning, and Robotics. I enjoy exploring the intersection of research and practical engineering.",
  },
  {
    question: "What kind of projects do you build?",
    answer:
      "I focus on end-to-end intelligent systems rather than isolated model experiments. My work ranges from healthcare prediction and medical imaging to sign language recognition, deepfake detection, AI-powered restoration, and robotic-arm simulation.",
  },
  {
    question: "What was your experience at IIT Ropar × NIELIT Ropar?",
    answer:
      "I completed a six-month AI/ML Developer & Research Internship, from January to July 2026. During this experience, I worked on applied AI and machine learning systems across areas including healthcare, computer vision, classification, and generative AI.",
  },
  {
    question: "What is MultiModex AI?",
    answer:
      "MultiModex AI is my startup initiative focused on building an AI workforce for businesses. The broader vision is to develop intelligent, practical AI systems that can automate workflows and make advanced AI more accessible.",
  },
  {
    question: "Are your projects open source?",
    answer:
      "Several of my projects are publicly available on GitHub. You can explore their source code, technical implementations, and documentation through my [GitHub profile](https://github.com/BhavyaKansal20). Some projects also have live demonstrations.",
  },
  {
    question: "Are the projects production-ready?",
    answer:
      "Project maturity varies. Some have deployed demonstrations, while others are research-oriented prototypes or ongoing development projects. I aim to document their architecture, capabilities, limitations, and future improvements transparently.",
  },
  {
    question: "Are you open to internships and research collaborations?",
    answer:
      "Yes. I’m interested in AI/ML internships, research opportunities, technical collaborations, and opportunities to work on meaningful engineering problems—particularly in Generative AI, Healthcare AI, and Robotics.",
  },
  {
    question: "What technologies do you work with?",
    answer:
      "My toolkit includes Python, PyTorch, TensorFlow, Scikit-learn, OpenCV, FastAPI, Flask, React, Next.js, SQL databases, and deployment tools. I choose technologies based on the problem rather than forcing every project into the same stack.",
  },
  {
    question: "How can I contact you?",
    answer:
      "For professional opportunities, research discussions, or collaborations, reach out through [LinkedIn](https://www.linkedin.com/in/kansal20) or email me at [kansalbhavya27@gmail.com](mailto:kansalbhavya27@gmail.com).",
  },
];

function renderAnswerWithLinks(text: string) {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\))/g);
  return parts.map((part, idx) => {
    const match = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (match) {
      const [, label, href] = match;
      const isExternal = href.startsWith("http");
      return (
        <a
          key={idx}
          href={href}
          target={isExternal ? "_blank" : undefined}
          rel={isExternal ? "noopener noreferrer" : undefined}
          className="text-accent font-semibold underline decoration-accent/40 underline-offset-4 hover:decoration-accent transition-colors"
        >
          {label}
        </a>
      );
    }
    return <Fragment key={idx}>{part}</Fragment>;
  });
}

const FAQ = () => {
  const { ref: faqRef, isVisible: faqVisible } = useScrollAnimation();

  return (
    <section id="faq" ref={faqRef} className="py-20 sm:py-24 bg-transparent relative overflow-hidden">
      <div className="aurora-bg" aria-hidden />
      <div className="max-w-7xl mx-auto px-5 sm:px-6 relative z-10">
        <div className="grid lg:grid-cols-[0.86fr_1.14fr] gap-10 lg:gap-16 items-start">
          {/* Left — Sticky Intro + CTA */}
          <div className={`lg:sticky lg:top-28 ${faqVisible ? "scroll-animate" : "opacity-0"}`}>
            <span className="eyebrow">Questions &amp; Answers</span>
            <h2 className="display-heading text-4xl md:text-5xl font-bold mt-5 sm:whitespace-nowrap tracking-tight">
              Frequently Asked Questions
            </h2>
            <div className="section-rule mt-8 mb-7 max-w-xs" />
            <p className="text-muted-foreground text-base leading-relaxed max-w-sm">
              Still have a question? Feel free to reach out. I'm always open to meaningful technical
              conversations and collaboration.
            </p>
            <div className="flex flex-wrap gap-3 mt-6">
              <a href="mailto:kansalbhavya27@gmail.com" target="_blank" rel="noopener noreferrer">
                <Button className="rounded-full gap-2 px-6 py-5 text-sm font-medium shadow-md">
                  Ask me directly
                  <ArrowUpRight className="w-4 h-4" />
                </Button>
              </a>
              <Button
                type="button"
                variant="outline"
                onClick={() => window.dispatchEvent(new CustomEvent("open-command-palette"))}
                className="rounded-full gap-2 px-5 py-5 text-sm font-medium border-border bg-card/60 backdrop-blur-md"
              >
                <Sparkles className="w-4 h-4 text-accent" />
                Ask AAGNI AI
              </Button>
            </div>
          </div>

          {/* Right — Liquid-Glass / Claymorphic Accordion Cards */}
          <div className="w-full mt-2 lg:mt-0">
            <Accordion type="single" collapsible className="space-y-3.5">
              {faqs.map((faq, index) => (
                <AccordionItem
                  key={faq.question}
                  value={`item-${index}`}
                  className={`glass-card group rounded-2xl px-4 sm:px-6 border border-border/70 transition-all data-[state=open]:border-accent/40 ${
                    faqVisible
                      ? `scroll-animate scroll-animate-delay-${Math.min((index % 4) + 1, 4)}`
                      : "opacity-0"
                  }`}
                >
                  <AccordionTrigger className="text-base md:text-lg font-semibold hover:no-underline py-5 px-0 text-left leading-snug">
                    <span className="flex items-start gap-3.5 sm:gap-4 w-full pr-4">
                      <span className="clay-well w-7 h-7 rounded-lg flex items-center justify-center text-accent font-bold text-xs tabular-nums mt-0.5 flex-shrink-0 border border-border/60">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="text-foreground group-hover:text-accent transition-colors duration-200">
                        {faq.question}
                      </span>
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground pb-5 pl-[2.75rem] sm:pl-[2.9rem] pr-2 text-sm sm:text-base leading-relaxed">
                    {renderAnswerWithLinks(faq.answer)}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
