import { Fragment } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { ArrowUpRight } from "lucide-react";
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
    <section id="faq" ref={faqRef} className="py-16 sm:py-24 relative">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 relative z-10">
        <div className="grid lg:grid-cols-[0.85fr_1.15fr] gap-10 lg:gap-16 items-start">
          {/* Left Sticky Header */}
          <div className={`lg:sticky lg:top-28 ${faqVisible ? "scroll-animate" : "opacity-0"}`}>
            <span className="eyebrow">Questions &amp; Answers</span>
            <h2 className="display-heading text-3xl sm:text-5xl font-extrabold mt-4 tracking-tight">
              Frequently Asked Questions
            </h2>
            <div className="section-rule mt-6 mb-6 max-w-xs" />
            <p className="text-muted-foreground text-sm sm:text-base leading-relaxed max-w-md">
              Still have a question? Feel free to reach out. I'm always open to meaningful technical
              conversations and collaboration.
            </p>
            <div className="flex flex-wrap gap-3 mt-6">
              <a href="mailto:kansalbhavya27@gmail.com" target="_blank" rel="noopener noreferrer">
                <Button className="rounded-full gap-2 px-6 py-5 text-sm font-semibold bg-foreground text-background hover:opacity-90">
                  Ask me directly
                  <ArrowUpRight className="w-4 h-4" />
                </Button>
              </a>
              <Button
                type="button"
                variant="outline"
                onClick={() => window.dispatchEvent(new CustomEvent("open-command-palette"))}
                className="rounded-full px-5 py-5 text-sm font-semibold border-border"
              >
                Ask AAGNI AI
              </Button>
            </div>
          </div>

          {/* Right Accordion */}
          <div className="w-full">
            <Accordion type="single" collapsible className="space-y-3">
              {faqs.map((faq, index) => (
                <AccordionItem
                  key={faq.question}
                  value={`item-${index}`}
                  className="surface-card rounded-2xl px-5 sm:px-6 border border-border/80"
                >
                  <AccordionTrigger className="text-sm sm:text-base md:text-lg font-semibold hover:no-underline py-5 text-left leading-snug">
                    <span className="flex items-start gap-3.5 w-full pr-4">
                      <span className="text-accent font-mono text-xs sm:text-sm min-w-[1.8rem] tabular-nums mt-0.5 font-bold">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="text-foreground group-hover:text-accent transition-colors">
                        {faq.question}
                      </span>
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground pb-5 pl-[2.65rem] pr-2 text-sm sm:text-[15px] leading-relaxed">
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
