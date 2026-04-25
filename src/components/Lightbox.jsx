import { useCallback, useEffect, useMemo, useRef, useState } from "react";

const SWIPE_THRESHOLD = 40;
const TRANSITION_MS = 200; // matches your animation timing

export default function Lightbox({ images = [], initialIndex = 0, onClose }) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex || 0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const overlayRef = useRef(null);
  const contentRef = useRef(null);
  const closeButtonRef = useRef(null);
  const prevFocusedRef = useRef(null);
  const touchStartX = useRef(null);
  const transitionTimer = useRef(null);

  // ensure index stays valid when images change
  useEffect(() => {
    if (!images || images.length === 0) {
      setCurrentIndex(0);
      return;
    }
    setCurrentIndex((i) => {
      if (i >= images.length) return 0;
      if (i < 0) return Math.max(0, images.length - 1);
      return i;
    });
  }, [images]);

  // set initial index when parent changes it
  useEffect(() => setCurrentIndex(initialIndex || 0), [initialIndex]);

  // save previous focus & move focus to close button for a11y
  useEffect(() => {
    prevFocusedRef.current = document.activeElement;
    const t = setTimeout(() => closeButtonRef.current?.focus(), 0);
    return () => {
      clearTimeout(t);
      prevFocusedRef.current?.focus?.();
    };
  }, []);

  // keyboard controls + trap tab
  const trapTab = useCallback((e) => {
    if (!overlayRef.current) return;
    const focusable = overlayRef.current.querySelectorAll(
      'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'
    );
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }, []);

  const handleNext = useCallback(() => {
    if (images.length <= 1) return;
    if (transitionTimer.current) return; // debounce rapid clicks
    setIsTransitioning(true);
    setCurrentIndex((p) => (p + 1) % images.length);
    transitionTimer.current = setTimeout(() => {
      setIsTransitioning(false);
      transitionTimer.current = null;
    }, TRANSITION_MS);
  }, [images.length]);

  const handlePrev = useCallback(() => {
    if (images.length <= 1) return;
    if (transitionTimer.current) return;
    setIsTransitioning(true);
    setCurrentIndex((p) => (p - 1 + images.length) % images.length);
    transitionTimer.current = setTimeout(() => {
      setIsTransitioning(false);
      transitionTimer.current = null;
    }, TRANSITION_MS);
  }, [images.length]);

  const handleKeyDown = useCallback(
    (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose?.();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        handleNext();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        handlePrev();
      } else if (e.key === "Tab") {
        trapTab(e);
      }
    },
    [handleNext, handlePrev, onClose, trapTab]
  );

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  // Click outside -> close (but ignore clicks inside content)
  const onOverlayClick = (e) => {
    if (!contentRef.current) return;
    if (!contentRef.current.contains(e.target)) {
      onClose?.();
    }
  };

  // Touch swipe support
  const onTouchStart = (e) => {
    touchStartX.current = e.touches?.[0]?.clientX ?? null;
  };
  const onTouchEnd = (e) => {
    const startX = touchStartX.current;
    touchStartX.current = null;
    if (startX === null) return;
    const endX = e.changedTouches?.[0]?.clientX ?? 0;
    const delta = endX - startX;
    if (delta > SWIPE_THRESHOLD) handlePrev();
    else if (delta < -SWIPE_THRESHOLD) handleNext();
  };

  // tidy up timers on unmount
  useEffect(() => {
    return () => {
      if (transitionTimer.current) {
        clearTimeout(transitionTimer.current);
        transitionTimer.current = null;
      }
    };
  }, []);

  const current = images?.[currentIndex] ?? null;
  const imageKey = useMemo(() => (current ? `${current.id}-${currentIndex}` : "blank"), [current, currentIndex]);

  if (!current) return null;

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 px-4"
      role="dialog"
      aria-modal="true"
      aria-label="Image preview"
      onClick={onOverlayClick}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <div
        ref={contentRef}
        className="relative w-full max-w-5xl rounded-3xl bg-white p-6 shadow-gold"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Controls overlay container with higher z-index to ensure clickability above media */}
        <div className="pointer-events-none absolute inset-0 z-50">
          <div className="pointer-events-auto relative h-full">
            {/* Close button with yellow glow on hover/focus - z-50 ensures it renders above video controls */}
            <button
              ref={closeButtonRef}
              type="button"
              onClick={() => onClose?.()}
              className="absolute right-6 top-6 z-50 rounded-full border border-[color:#d79b00]/60 bg-white/90 backdrop-blur-sm px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-black shadow-sm transition-all duration-150 focus:outline-none focus-visible:ring-4 focus-visible:ring-yellow-300 focus-visible:ring-opacity-60 hover:shadow-[0_6px_24px_rgba(242,169,0,0.26)] active:scale-95"
              aria-label="Close preview"
              tabIndex={0}
            >
              Close
            </button>

            {/* Desktop left/right nav - fixed positions above media */}
            <button
              type="button"
              onClick={handlePrev}
              className="absolute left-4 top-1/2 z-50 hidden -translate-y-1/2 rounded-full border border-[color:#d79b00]/60 bg-white/80 p-3 text-lg font-bold text-black shadow-card transition hover:bg-[color:#d79b00] sm:flex"
              aria-label="Previous image"
              tabIndex={0}
            >
              ‹
            </button>
            <button
              type="button"
              onClick={handleNext}
              className="absolute right-4 top-1/2 z-50 hidden -translate-y-1/2 rounded-full border border-[color:#d79b00]/60 bg-white/80 p-3 text-lg font-bold text-black shadow-card transition hover:bg-[color:#d79b00] sm:flex"
              aria-label="Next image"
              tabIndex={0}
            >
              ›
            </button>
          </div>
        </div>

        {/* Media container with lower z-index */}
        <div className="relative z-10 flex flex-col items-center gap-4">
          <div className="relative flex h-[60vh] w-full items-center justify-center overflow-hidden rounded-2xl bg-black/5">
            <img
              key={imageKey}
              src={current.src}
              alt={current.alt || `Image ${currentIndex + 1}`}
              loading="lazy"
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = "/images/placeholder-400.png";
                e.currentTarget.alt = "Image not available";
              }}
              className={`max-h-full max-w-full object-contain transition-opacity duration-200 ${
                isTransitioning ? "opacity-70" : "opacity-100"
              }`}
            />
          </div>

          <div className="flex w-full flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="text-sm text-gray-600">{current.alt}</div>
          </div>
        </div>

        {/* Mobile Prev/Next */}
        <div className="mt-4 flex items-center justify-between sm:hidden">
          <button
            type="button"
            onClick={handlePrev}
            className="rounded-full border border-[color:#d79b00]/60 px-4 py-2 text-sm font-semibold uppercase tracking-[0.3em]"
            aria-label="Previous image"
          >
            Prev
          </button>
          <button
            type="button"
            onClick={handleNext}
            className="rounded-full border border-[color:#d79b00]/60 px-4 py-2 text-sm font-semibold uppercase tracking-[0.3em]"
            aria-label="Next image"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
