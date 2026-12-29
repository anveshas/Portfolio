import React, { Suspense, lazy, useEffect, useRef, useState } from "react";

// 3D pieces are code-split so three.js never delays the first paint.
const StarsCanvas = lazy(() => import("./canvas/Stars"));
const EarthCanvas = lazy(() => import("./canvas/Earth"));

const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Animated star field behind the whole page, loaded once the browser is idle. */
export const StarBackground = () => {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const start = () => setReady(true);
    const id = "requestIdleCallback" in window ? window.requestIdleCallback(start, { timeout: 2000 }) : setTimeout(start, 1200);
    return () => ("cancelIdleCallback" in window ? window.cancelIdleCallback(id) : clearTimeout(id));
  }, []);

  if (!ready) return null;
  return (
    <Suspense fallback={null}>
      <StarsCanvas className='pointer-events-none fixed inset-0 -z-10 opacity-0 animate-[fadeIn_1.2s_ease-out_forwards]' />
    </Suspense>
  );
};

/** Draggable globe, mounted only on large screens once it scrolls near the viewport. */
export const Globe = ({ className = "" }) => {
  const ref = useRef(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const large = window.matchMedia("(min-width: 1024px)");
    if (!large.matches || prefersReducedMotion() || !ref.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShow(true);
          observer.disconnect();
        }
      },
      { rootMargin: "300px 0px" }
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={className} aria-hidden='true'>
      {show && (
        <Suspense fallback={null}>
          <EarthCanvas />
        </Suspense>
      )}
    </div>
  );
};

/** Moves a soft highlight to the pointer position on whichever .card is hovered. */
export const useCardSpotlight = () => {
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const onMove = (e) => {
      const card = e.target.closest?.(".card");
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
      card.style.setProperty("--my", `${e.clientY - rect.top}px`);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);
};
