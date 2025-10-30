"use client";

import { useRef, useEffect, useState } from "react";
import { gsap } from "gsap";

export default function MouseTracker() {
  const trackerRef = useRef<HTMLDivElement>(null);
  const [isHovering, setIsHovering] = useState(false);
  const [isActive, setIsActive] = useState(false); // controls visibility after first movement

  useEffect(() => {
    const tracker = trackerRef.current;
    if (!tracker) return;

    const move = (e: MouseEvent) => {
      // 👇 Make sure the tracker becomes visible on first move
      setIsActive(true);

      gsap.set(tracker, {
        x: e.clientX - 10,
        y: e.clientY - 10,
      });
    };

    const hoverables = document.querySelectorAll("a, button, .hover-target");
    hoverables.forEach((el) => {
      el.addEventListener("mouseenter", () => setIsHovering(true));
      el.addEventListener("mouseleave", () => setIsHovering(false));
    });

    window.addEventListener("mousemove", move);

    return () => {
      window.removeEventListener("mousemove", move);
      hoverables.forEach((el) => {
        el.removeEventListener("mouseenter", () => setIsHovering(true));
        el.removeEventListener("mouseleave", () => setIsHovering(false));
      });
    };
  }, []);

  return (
    <>
      {/* Hide system cursor */}
      <style jsx global>{`
        * {
          cursor: none !important;
        }
      `}</style>

      {/* Custom cursor */}
      <div
        ref={trackerRef}
        className={`pointer-events-none fixed top-0 left-0 z-[9999] rounded-full transition-all duration-300 ease-out
        ${isActive ? "opacity-100 scale-100" : "opacity-0 scale-50"}
        ${isHovering
          ? "w-15 h-15 bg-white mix-blend-difference scale-110"
          : "w-10 h-10 bg-teal-300/60 border border-teal-200/60 backdrop-blur-sm"}`}
      />
    </>
  );
}
