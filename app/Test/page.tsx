"use client";

import { useState, useRef, useEffect } from "react";

export default function BrushHoverConnector() {
  const menuLeft = ["Home", "About", "Services"];
  const menuRight = ["Projects", "Blog", "Contact"];

  const [hovered, setHovered] = useState<{ side: "left" | "right"; index: number } | null>(null);
  const [pathData, setPathData] = useState("");
  const leftRefs = useRef<(HTMLDivElement | null)[]>([]);
  const rightRefs = useRef<(HTMLDivElement | null)[]>([]);

  // --- calculate connecting path ---
  const generatePath = (fromEl: HTMLElement, toEl: HTMLElement) => {
    const a = fromEl.getBoundingClientRect();
    const b = toEl.getBoundingClientRect();

    const startX = a.right;
    const startY = a.top + a.height / 2;

    const endX = b.left;
    const endY = b.top + b.height / 2;

    const midX = (startX + endX) / 2;

    return `
      M ${startX} ${startY}
      C ${midX} ${startY - 120},
        ${midX} ${endY + 120},
        ${endX} ${endY}
    `;
  };

  useEffect(() => {
    if (!hovered) return setPathData("");

    const from =
      hovered.side === "left"
        ? leftRefs.current[hovered.index]
        : rightRefs.current[hovered.index];

    const to =
      hovered.side === "left"
        ? rightRefs.current[1] // connect to ANY right item (edit if needed)
        : leftRefs.current[1];

    if (from && to) {
      const path = generatePath(from, to);
      setPathData(path);
    }
  }, [hovered]);

  return (
    <div className="w-full min-h-screen bg-black text-white flex items-center justify-center p-20">

      {/* Brushy SVG Layer */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none">
        <defs>
          <filter id="brushy">
            <feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves="4" result="noise"/>
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="12" />
          </filter>
        </defs>

        {pathData && (
          <path
            d={pathData}
            stroke="#00E6C3"
            strokeWidth="14"
            strokeLinecap="round"
            fill="none"
            filter="url(#brushy)"
            strokeDasharray="1000"
            strokeDashoffset="1000"
            style={{
              animation: "draw 0.6s ease-out forwards"
            }}
          />
        )}
      </svg>

      {/* Layout */}
      <div className="flex gap-40 relative z-10">

        {/* LEFT */}
        <div className="space-y-10 text-3xl">
          {menuLeft.map((item, i) => (
            <div
              key={item}
              ref={(el) => (leftRefs.current[i] = el)}
              onMouseEnter={() => setHovered({ side: "left", index: i })}
              onMouseLeave={() => setHovered(null)}
              className="cursor-pointer hover:text-cyan-300 transition"
            >
              {item}
            </div>
          ))}
        </div>

        {/* RIGHT */}
        <div className="space-y-10 text-3xl">
          {menuRight.map((item, i) => (
            <div
              key={item}
              ref={(el) => (rightRefs.current[i] = el)}
              onMouseEnter={() => setHovered({ side: "right", index: i })}
              onMouseLeave={() => setHovered(null)}
              className="cursor-pointer hover:text-pink-400 transition"
            >
              {item}
            </div>
          ))}
        </div>
      </div>

      {/* Animation */}
      <style>{`
        @keyframes draw {
          from { stroke-dashoffset: 1000; opacity: 0.2; }
          to { stroke-dashoffset: 0; opacity: 1; }
        }
      `}</style>
    </div>
  );
}
