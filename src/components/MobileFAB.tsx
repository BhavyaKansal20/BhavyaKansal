import React, { useState, useEffect } from "react";
import { Sparkles, X } from "lucide-react";

const MobileFAB: React.FC = () => {
  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    const popupShown = localStorage.getItem("aagni-welcome-shown");
    if (!popupShown) {
      const showTimer = window.setTimeout(() => {
        setShowTooltip(true);
      }, 2800);
      const hideTimer = window.setTimeout(() => {
        setShowTooltip(false);
        localStorage.setItem("aagni-welcome-shown", "true");
      }, 9800);
      return () => {
        window.clearTimeout(showTimer);
        window.clearTimeout(hideTimer);
      };
    }
  }, []);

  const handleClick = () => {
    window.dispatchEvent(new CustomEvent("open-command-palette"));
    setShowTooltip(false);
    localStorage.setItem("aagni-welcome-shown", "true");
  };

  return (
    <>
      <button
        type="button"
        aria-label="Open AAGNI AI Assistant"
        onClick={handleClick}
        id="mobile-fab"
        className="fixed bottom-4 right-4 sm:bottom-7 sm:right-7 z-40 group flex items-center justify-center sm:gap-2.5 w-11 h-11 sm:w-auto sm:h-12 sm:px-5 rounded-full bg-foreground text-background border border-border/40 shadow-[0_14px_34px_-10px_rgba(15,23,42,0.45)] dark:shadow-[0_14px_34px_-10px_rgba(0,0,0,0.8)] hover:scale-[1.03] active:scale-[0.98] transition-all duration-200 cursor-pointer"
      >
        <span className="relative flex items-center justify-center w-6 h-6 rounded-full bg-accent text-white flex-shrink-0">
          <Sparkles className="w-3.5 h-3.5" />
          <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-emerald-400 ring-2 ring-foreground" />
        </span>
        <span className="hidden sm:inline text-sm font-semibold tracking-tight whitespace-nowrap">
          AAGNI AI
        </span>
      </button>

      {showTooltip && (
        <div className="fixed bottom-20 right-4 sm:bottom-24 sm:right-7 z-40 max-w-[260px] animate-slide-up">
          <div className="bg-popover border border-border text-popover-foreground px-4 py-3 rounded-2xl rounded-br-sm text-xs sm:text-sm shadow-xl flex items-start gap-2.5">
            <div className="leading-relaxed">
              Hi! Ask <strong className="text-accent font-semibold">AAGNI AI</strong> about Bhavya's research, projects, or experience.
            </div>
            <button
              type="button"
              aria-label="Dismiss tip"
              onClick={(e) => {
                e.stopPropagation();
                setShowTooltip(false);
                localStorage.setItem("aagni-welcome-shown", "true");
              }}
              className="text-muted-foreground hover:text-foreground p-0.5 flex-shrink-0"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default MobileFAB;
