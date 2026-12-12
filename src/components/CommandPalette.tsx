import { useEffect, useRef, useState } from "react";
import {
  Download,
  Globe,
  Linkedin,
  Mail,
  Paperclip,
  Send,
  Sparkles,
  Trash2,
  X,
} from "lucide-react";
import { useTheme } from "next-themes";
import { extractActions, runActions } from "@/lib/aiActions";

let _queryAILib: typeof import("@/lib/aiSearch") | null = null;
const loadQueryAI = async () => {
  if (!_queryAILib) {
    _queryAILib = await import("@/lib/aiSearch");
  }
  return _queryAILib.queryAI;
};

interface Message {
  id: string;
  sender: "user" | "bot" | "system";
  text: string;
  timestamp: Date;
}

const suggestionPills = [
  "Best AI/ML projects",
  "Research focus",
  "IIT Ropar internship",
  "Code Metrics",
  "View resume",
  "Contact",
];

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatMessageText(rawText: string): string {
  let formatted = escapeHtml(rawText)
    .replace(/\*\*(.*?)\*\*/g, '<strong class="font-bold text-foreground">$1</strong>')
    .replace(/\*(.*?)\*/g, "<em>$1</em>");

  formatted = formatted.replace(/^\s*[-*]\s+(.*?)$/gm, "• $1");

  const markdownLinkRegex = /\[([^\]]+)\]\((https?:\/\/[^)]+|mailto:[^)]+|\/[^)]+)\)/g;
  formatted = formatted.replace(
    markdownLinkRegex,
    '<a href="$2" target="_blank" rel="noopener noreferrer" class="text-accent font-semibold underline underline-offset-2 hover:opacity-80">$1</a>'
  );

  return formatted;
}

const CommandPalette = () => {
  const { setTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const [isRendered, setIsRendered] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      sender: "bot",
      text: "Hello! I'm **AAGNI AI**, Bhavya's portfolio co-pilot. Ask about his Generative AI, healthcare & robotics research, IIT Ropar internship, projects, achievements, or open his resume directly.",
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [aiLoading, setAiLoading] = useState(false);
  const [showAttachMenu, setShowAttachMenu] = useState(false);

  const closeTimerRef = useRef<number | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const attachMenuRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, aiLoading]);

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (showAttachMenu && attachMenuRef.current && !attachMenuRef.current.contains(e.target as Node)) {
        setShowAttachMenu(false);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, [showAttachMenu]);

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((prev) => !prev);
      }
      if (e.key === "Escape") {
        setOpen(false);
        setShowAttachMenu(false);
      }
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  useEffect(() => {
    const openHandler = () => setOpen((prev) => !prev);
    window.addEventListener("open-command-palette", openHandler as EventListener);
    return () => window.removeEventListener("open-command-palette", openHandler as EventListener);
  }, []);

  useEffect(() => {
    if (open) {
      if (closeTimerRef.current) {
        window.clearTimeout(closeTimerRef.current);
        closeTimerRef.current = null;
      }
      setIsRendered(true);
      setIsClosing(false);
      window.setTimeout(() => inputRef.current?.focus(), 140);
      return;
    }

    if (!isRendered) return;

    setIsClosing(true);
    closeTimerRef.current = window.setTimeout(() => {
      setIsRendered(false);
      setIsClosing(false);
      closeTimerRef.current = null;
    }, 220);

    return () => {
      if (closeTimerRef.current) {
        window.clearTimeout(closeTimerRef.current);
        closeTimerRef.current = null;
      }
    };
  }, [open, isRendered]);

  const handleSendMessage = async (text: string) => {
    if (!text.trim()) return;

    const userMsg: Message = {
      id: Math.random().toString(36).substring(7),
      sender: "user",
      text,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue("");
    setAiLoading(true);
    setShowAttachMenu(false);

    try {
      const historyContext = messages
        .slice(-6)
        .map((m) => `${m.sender === "user" ? "User" : "AAGNI"}: ${m.text}`)
        .join("\n");

      const compoundQuery = `[Conversation History]\n${historyContext}\n\n[Current User Question]\n${text}`;
      const queryAI = await loadQueryAI();
      const rawResponse = await queryAI(compoundQuery);
      const { text: cleanText, actions } = extractActions(rawResponse);

      const botMsg: Message = {
        id: Math.random().toString(36).substring(7),
        sender: "bot",
        text: cleanText || rawResponse,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botMsg]);

      if (actions.length) {
        window.setTimeout(() => runActions(actions, { setTheme }), 350);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: Math.random().toString(36).substring(7),
          sender: "bot",
          text: "I am having trouble connecting right now. You can reach Bhavya directly at [kansalbhavya27@gmail.com](mailto:kansalbhavya27@gmail.com).",
          timestamp: new Date(),
        },
      ]);
    } finally {
      setAiLoading(false);
    }
  };

  const handleSuggestionClick = (suggestion: string) => {
    if (suggestion === "View resume") {
      window.open("/Bhavya-Kansal-Resume.pdf", "_blank");
      setMessages((prev) => [
        ...prev,
        {
          id: Math.random().toString(36).substring(7),
          sender: "user",
          text: "Open Bhavya's resume",
          timestamp: new Date(),
        },
        {
          id: Math.random().toString(36).substring(7),
          sender: "bot",
          text: "Opened Bhavya's resume in a new tab. You can also [download the PDF directly](/Bhavya-Kansal-Resume.pdf).",
          timestamp: new Date(),
        },
      ]);
      return;
    }
    handleSendMessage(suggestion);
  };

  const handleShareClick = (type: "email" | "github" | "linkedin" | "resume") => {
    setShowAttachMenu(false);
    if (type === "email") {
      setMessages((prev) => [
        ...prev,
        {
          id: Math.random().toString(36).substring(7),
          sender: "bot",
          text: "Direct Contact:\n• **Primary Email:** [kansalbhavya27@gmail.com](mailto:kansalbhavya27@gmail.com)\n• **Secondary Email:** [kansalbhavya20@icloud.com](mailto:kansalbhavya20@icloud.com)",
          timestamp: new Date(),
        },
      ]);
    } else if (type === "github") {
      window.open("https://github.com/BhavyaKansal20", "_blank");
      setMessages((prev) => [
        ...prev,
        {
          id: Math.random().toString(36).substring(7),
          sender: "bot",
          text: "Opened Bhavya's [GitHub profile](https://github.com/BhavyaKansal20) in a new tab.",
          timestamp: new Date(),
        },
      ]);
    } else if (type === "linkedin") {
      window.open("https://www.linkedin.com/in/kansal20", "_blank");
      setMessages((prev) => [
        ...prev,
        {
          id: Math.random().toString(36).substring(7),
          sender: "bot",
          text: "Opened Bhavya's [LinkedIn profile](https://www.linkedin.com/in/kansal20) in a new tab.",
          timestamp: new Date(),
        },
      ]);
    } else if (type === "resume") {
      window.open("/Bhavya-Kansal-Resume.pdf", "_blank");
      setMessages((prev) => [
        ...prev,
        {
          id: Math.random().toString(36).substring(7),
          sender: "bot",
          text: "Opened [Bhavya's Resume (PDF)](/Bhavya-Kansal-Resume.pdf) in a new tab.",
          timestamp: new Date(),
        },
      ]);
    }
  };

  const handleClearChat = () => {
    setMessages([
      {
        id: "welcome-" + Date.now(),
        sender: "bot",
        text: "Conversation reset. Ask me anything about Bhavya's research interests, IIT Ropar internship, live projects, certifications, or resume.",
        timestamp: new Date(),
      },
    ]);
  };

  if (!isRendered) return null;

  return (
    <div
      role="dialog"
      aria-label="AAGNI AI Assistant"
      className={`fixed bottom-4 right-3 sm:bottom-24 sm:right-7 z-50 w-[calc(100vw-1.5rem)] sm:w-[420px] h-[78dvh] max-h-[630px] rounded-3xl glass-card premium-panel border border-border shadow-[0_24px_80px_-16px_rgba(15,23,42,0.35)] dark:shadow-[0_28px_90px_-16px_rgba(0,0,0,0.85)] backdrop-blur-2xl flex flex-col overflow-hidden transition-all duration-200 ${
        isClosing ? "opacity-0 translate-y-4 pointer-events-none" : "animate-slide-up"
      }`}
    >
      {/* Header */}
      <div className="px-5 py-3.5 flex items-center justify-between border-b border-border/80 bg-secondary/45">
        <div className="flex items-center gap-3">
          <div className="relative w-9 h-9 rounded-xl bg-foreground text-background flex items-center justify-center shadow-sm">
            <Sparkles className="w-4 h-4 text-accent" />
            <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-500 ring-2 ring-card" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-foreground tracking-tight flex items-center gap-2">
              AAGNI AI
              <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-accent/12 text-accent border border-accent/25">
                Co-pilot
              </span>
            </h4>
            <p className="text-[11px] text-muted-foreground">Context-aware portfolio assistant</p>
          </div>
        </div>

        <div className="flex items-center gap-1">
          <a
            href="mailto:kansalbhavya27@gmail.com"
            className="p-2 rounded-full hover:bg-secondary text-muted-foreground hover:text-foreground transition-colors"
            title="Email Bhavya"
            aria-label="Email Bhavya"
          >
            <Mail className="w-4 h-4" />
          </a>
          <button
            type="button"
            onClick={handleClearChat}
            className="p-2 rounded-full hover:bg-secondary text-muted-foreground hover:text-foreground transition-colors"
            title="Reset conversation"
            aria-label="Reset conversation"
          >
            <Trash2 className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              setShowAttachMenu(false);
            }}
            className="p-2 rounded-full hover:bg-secondary text-muted-foreground hover:text-foreground transition-colors"
            title="Close assistant (Esc)"
            aria-label="Close assistant"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Messages Feed */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg) => {
          const isUser = msg.sender === "user";
          return (
            <div key={msg.id} className={`flex flex-col ${isUser ? "items-end" : "items-start"}`}>
              <div
                className={`max-w-[86%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                  isUser
                    ? "bg-foreground text-background rounded-br-sm shadow-sm"
                    : "bg-secondary/75 text-foreground border border-border/80 rounded-bl-sm"
                }`}
              >
                <div
                  className="whitespace-pre-wrap break-words"
                  dangerouslySetInnerHTML={{ __html: formatMessageText(msg.text) }}
                />
                <div
                  className={`mt-1 text-[10px] tabular-nums ${
                    isUser ? "text-background/65 text-right" : "text-muted-foreground"
                  }`}
                >
                  {msg.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                </div>
              </div>
            </div>
          );
        })}

        {aiLoading && (
          <div className="flex items-start">
            <div className="bg-secondary/75 border border-border/80 rounded-2xl rounded-bl-sm px-4 py-3">
              <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 bg-accent rounded-full animate-bounce" />
                <span
                  className="w-1.5 h-1.5 bg-accent rounded-full animate-bounce"
                  style={{ animationDelay: "120ms" }}
                />
                <span
                  className="w-1.5 h-1.5 bg-accent rounded-full animate-bounce"
                  style={{ animationDelay: "240ms" }}
                />
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Quick Prompts */}
      <div className="flex flex-wrap gap-1.5 px-3.5 py-2.5 border-t border-border/70 bg-secondary/25">
        {suggestionPills.map((pill) => (
          <button
            key={pill}
            type="button"
            onClick={() => handleSuggestionClick(pill)}
            className="flex-shrink-0 bg-card hover:bg-secondary text-muted-foreground hover:text-foreground rounded-full px-3 py-1 text-xs font-medium whitespace-nowrap border border-border transition-colors"
          >
            {pill}
          </button>
        ))}
      </div>

      {/* Composer */}
      <div className="relative p-3 border-t border-border bg-card/90 flex items-center gap-2">
        <div ref={attachMenuRef} className="relative">
          <button
            type="button"
            className={`w-9 h-9 rounded-full flex items-center justify-center transition-colors border ${
              showAttachMenu
                ? "bg-secondary text-foreground border-accent/40"
                : "bg-secondary/50 border-border text-muted-foreground hover:text-foreground"
            }`}
            onClick={() => setShowAttachMenu((v) => !v)}
            title="Quick links & actions"
            aria-label="Quick links & actions"
          >
            <Paperclip className="w-4 h-4" />
          </button>

          {showAttachMenu && (
            <div className="absolute bottom-12 left-0 bg-popover border border-border rounded-2xl p-1.5 flex flex-col gap-1 shadow-xl min-w-[190px] z-20 animate-slide-up">
              <button
                type="button"
                onClick={() => handleShareClick("resume")}
                className="flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-secondary text-foreground text-xs font-medium text-left"
              >
                <Download className="w-3.5 h-3.5 text-accent" />
                View Resume (PDF)
              </button>
              <button
                type="button"
                onClick={() => handleShareClick("email")}
                className="flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-secondary text-foreground text-xs font-medium text-left"
              >
                <Mail className="w-3.5 h-3.5 text-accent" />
                Contact Emails
              </button>
              <button
                type="button"
                onClick={() => handleShareClick("github")}
                className="flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-secondary text-foreground text-xs font-medium text-left"
              >
                <Globe className="w-3.5 h-3.5 text-accent" />
                GitHub Profile
              </button>
              <button
                type="button"
                onClick={() => handleShareClick("linkedin")}
                className="flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-secondary text-foreground text-xs font-medium text-left"
              >
                <Linkedin className="w-3.5 h-3.5 text-accent" />
                LinkedIn Profile
              </button>
            </div>
          )}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSendMessage(inputValue);
          }}
          className="flex-1 min-w-0 flex items-center bg-secondary/50 border border-border rounded-full px-3.5 py-1.5"
        >
          <input
            ref={inputRef}
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Ask about Bhavya's work..."
            className="w-full min-w-0 bg-transparent text-xs sm:text-sm text-foreground focus:outline-none placeholder:text-muted-foreground"
            disabled={aiLoading}
          />
        </form>

        <button
          type="button"
          onClick={() => {
            if (inputValue.trim() && !aiLoading) {
              handleSendMessage(inputValue);
            }
          }}
          disabled={aiLoading || !inputValue.trim()}
          aria-label="Send message"
          className={`w-9 h-9 rounded-full flex items-center justify-center transition-all flex-shrink-0 ${
            inputValue.trim()
              ? "bg-accent text-white hover:opacity-90 shadow-md"
              : "bg-secondary text-muted-foreground"
          }`}
        >
          <Send className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default CommandPalette;
