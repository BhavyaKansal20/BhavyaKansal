import React, { useState, useEffect, useRef } from "react";
import { Sparkles, X } from "lucide-react";

const MobileFAB: React.FC = () => {
  const [showTooltip, setShowTooltip] = useState(false);
  const fabRef = useRef<HTMLButtonElement>(null);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const popupShown = localStorage.getItem("aagni-welcome-shown");
    if (!popupShown) {
      const showTimer = window.setTimeout(() => {
        setShowTooltip(true);
      }, 2400);
      const hideTimer = window.setTimeout(() => {
        setShowTooltip(false);
        localStorage.setItem("aagni-welcome-shown", "true");
      }, 9400);

      return () => {
        window.clearTimeout(showTimer);
        window.clearTimeout(hideTimer);
      };
    }
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const isDesktopPointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!isDesktopPointer) return;

    let targetX = 0;
    let targetY = 0;

    const applyTransform = () => {
      if (!fabRef.current) return;
      fabRef.current.style.transform = `translate(${targetX}px, ${targetY}px)`;
      rafRef.current = null;
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!fabRef.current) return;
      const fabRect = fabRef.current.getBoundingClientRect();
      const fabCenterX = fabRect.left + fabRect.width / 2;
      const fabCenterY = fabRect.top + fabRect.height / 2;
      const distance = Math.hypot(e.clientX - fabCenterX, e.clientY - fabCenterY);

      if (distance < 100) {
        const attraction = Math.max(0, (100 - distance) / 100);
        targetX = (e.clientX - fabCenterX) * attraction * 0.14;
        targetY = (e.clientY - fabCenterY) * attraction * 0.14;
      } else {
        targetX = 0;
        targetY = 0;
      }

      if (rafRef.current === null) {
        rafRef.current = window.requestAnimationFrame(applyTransform);
      }
    };

    const currentFab = fabRef.current;
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current);
      if (currentFab) currentFab.style.transform = "translate(0px, 0px)";
    };
  }, []);

  const handleClick = () => {
    window.dispatchEvent(new CustomEvent("open-command-palette"));
    setShowTooltip(false);
    localStorage.setItem("aagni-welcome-shown", "true");
  };

  return (
    <>
      <button
        ref={fabRef}
        type="button"
        aria-label="Open AAGNI AI Assistant"
        onClick={handleClick}
        id="mobile-fab"
        className="fixed bottom-5 right-4 sm:bottom-7 sm:right-7 z-40 group flex items-center justify-center sm:gap-2.5 w-12 h-12 sm:w-auto sm:h-12 sm:px-5 rounded-full bg-foreground text-background border border-border/50 shadow-[0_14px_34px_-10px_rgba(15,23,42,0.45)] dark:shadow-[0_16px_38px_-10px_rgba(0,0,0,0.8)] hover:scale-[1.04] active:scale-[0.97] transition-all duration-200 cursor-pointer"
      >
        <span className="relative flex items-center justify-center w-7 h-7 rounded-full bg-accent text-white flex-shrink-0 shadow-sm">
          <Sparkles className="w-3.5 h-3.5" />
          <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-400 ring-2 ring-foreground" />
        </span>
        <span className="hidden sm:inline text-sm font-semibold tracking-wide whitespace-nowrap">
          AAGNI AI
        </span>
      </button>

      {showTooltip && (
        <div className="fixed bottom-20 right-4 sm:bottom-24 sm:right-7 z-40 max-w-[260px] animate-slide-up">
          <div className="glass-card bg-card/95 border border-border text-foreground px-4 py-3 rounded-2xl rounded-br-sm text-xs sm:text-sm shadow-2xl flex items-start gap-2.5">
            <div className="leading-relaxed">
              Ask <strong className="text-accent font-bold">AAGNI AI</strong> about Bhavya's research,
              projects, IIT Ropar internship, or resume.
            </div>
            <button
              type="button"
              aria-label="Dismiss assistant tip"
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
