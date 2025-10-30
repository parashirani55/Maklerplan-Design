"use client";
import { useState, useRef, useEffect } from "react";

export default function FullScreenMenu() {
  const leftItems: string[] = ["Home", "About", "Services"];
  const rightItems: string[] = ["Projects", "Blog", "Contact"];

  const [hoveredItem, setHoveredItem] = useState<{ side: "left" | "right"; index: number } | null>(null);
  const [currentRoute, setCurrentRoute] = useState<string>("Home");
  const [pathData, setPathData] = useState<string>("");
  const [pathLength, setPathLength] = useState<number>(0);
  const [animationKey, setAnimationKey] = useState<number>(0);
  const [lineColor, setLineColor] = useState<string>("#000");

  const brushColors = [
  "#FF7A00",
  "#FF8C1A",
  "#FF9833",
  "#FFA64D",
  "#FFB366",
  "#CC6A00",
  "#E67800"
];

  const getRandomBrushColor = () => brushColors[Math.floor(Math.random() * brushColors.length)];

  const leftRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const rightRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const pathRef = useRef<SVGPathElement>(null);

  /* ------------------ Path Logic ------------------ */
  useEffect(() => {
    if (hoveredItem) {
      const hoveredSide = hoveredItem.side;
      const hoveredIndex = hoveredItem.index;

      let fromEl: HTMLSpanElement | null = null;
      let toEl: HTMLSpanElement | null = null;
      let hoveredItemName = "";

      if (hoveredSide === "left") {
        hoveredItemName = leftItems[hoveredIndex];

        if (hoveredItemName === currentRoute) {
          setPathData("");
          return;
        }

        const currentRouteRightIndex = rightItems.indexOf(currentRoute);
        if (currentRouteRightIndex !== -1) {
          fromEl = rightRefs.current[currentRouteRightIndex];
          toEl = leftRefs.current[hoveredIndex];
        } else {
          const currentRouteLeftIndex = leftItems.indexOf(currentRoute);
          fromEl = leftRefs.current[currentRouteLeftIndex];
          toEl = leftRefs.current[hoveredIndex];
        }
      } else {
        hoveredItemName = rightItems[hoveredIndex];

        if (hoveredItemName === currentRoute) {
          setPathData("");
          return;
        }

        const currentRouteLeftIndex = leftItems.indexOf(currentRoute);
        if (currentRouteLeftIndex !== -1) {
          fromEl = leftRefs.current[currentRouteLeftIndex];
          toEl = rightRefs.current[hoveredIndex];
        } else {
          const currentRouteRightIndex = rightItems.indexOf(currentRoute);
          fromEl = rightRefs.current[currentRouteRightIndex];
          toEl = rightRefs.current[hoveredIndex];
        }
      }

      if (fromEl && toEl) {
        const path = generateCurvedPath(fromEl, toEl);
        setLineColor(getRandomBrushColor());
        setPathData(path);
        setAnimationKey((prev) => prev + 1);
      } else setPathData("");
    } else setPathData("");
  }, [hoveredItem, currentRoute]);

  /* Measure new path */
  useEffect(() => {
    if (pathRef.current && pathData) {
      setPathLength(pathRef.current.getTotalLength());
    }
  }, [pathData, animationKey]);

  /* ------------------ Path Generator ------------------ */
  const generateCurvedPath = (fromEl: HTMLSpanElement, toEl: HTMLSpanElement): string => {
    const fromRect = fromEl.getBoundingClientRect();
    const toRect = toEl.getBoundingClientRect();

    const startY = fromRect.top + fromRect.height / 2;
    const endY = toRect.top + toRect.height / 2;

    const fromLeft = fromRect.left;
    const fromRight = fromRect.right;
    const toLeft = toRect.left;
    const toRight = toRect.right;

    const sameSide =
      (fromRight < window.innerWidth / 2 && toLeft < window.innerWidth / 2) ||
      (fromLeft > window.innerWidth / 2 && toRight > window.innerWidth / 2);

    let startX, endX;

    if (sameSide) {
      const onLeftSide = fromRight < window.innerWidth / 2;
      const midY = (startY + endY) / 2;

      if (onLeftSide) {
        startX = fromRight;
        endX = toRight;
        const curveDepth = 250 + Math.random() * 200;
        const verticalOffset = (Math.random() - 0.5) * 150;

        const cp1X = startX + curveDepth;
        const cp1Y = startY + (midY - startY) * (0.2 + Math.random() * 0.3) + verticalOffset;

        const cp2X = endX + curveDepth * (0.8 + Math.random() * 0.4);
        const cp2Y = endY - (endY - midY) * (0.2 + Math.random() * 0.3) - verticalOffset;

        return `M ${startX} ${startY} C ${cp1X} ${cp1Y}, ${cp2X} ${cp2Y}, ${endX} ${endY}`;
      } else {
        startX = fromLeft;
        endX = toLeft;
        const curveDepth = 250 + Math.random() * 200;
        const verticalOffset = (Math.random() - 0.5) * 150;

        const cp1X = startX - curveDepth;
        const cp1Y = startY + (midY - startY) * (0.2 + Math.random() * 0.3) + verticalOffset;

        const cp2X = endX - curveDepth * (0.8 + Math.random() * 0.4);
        const cp2Y = endY - (endY - midY) * (0.2 + Math.random() * 0.3) - verticalOffset;

        return `M ${startX} ${startY} C ${cp1X} ${cp1Y}, ${cp2X} ${cp2Y}, ${endX} ${endY}`;
      }
    } else {
      if (fromRight < toLeft) {
        startX = fromRight;
        endX = toLeft;
      } else {
        startX = fromLeft;
        endX = toRight;
      }

      const distance = Math.abs(endX - startX);
      const heightDiff = Math.abs(endY - startY);

      const randomDir = Math.random() > 0.5 ? 1 : -1;
      const curveIntensity = distance * 0.3 + Math.random() * 100;
      const verticalVariation = heightDiff + Math.random() * 150;

      const cp1X = startX + (endX - startX) * 0.25;
      const cp1Y = startY + randomDir * curveIntensity + (Math.random() - 0.5) * verticalVariation;

      const cp2X = startX + (endX - startX) * 0.75;
      const cp2Y = endY - randomDir * curveIntensity * 0.8 + (Math.random() - 0.5) * verticalVariation;

      return `M ${startX} ${startY} C ${cp1X} ${cp1Y}, ${cp2X} ${cp2Y}, ${endX} ${endY}`;
    }
  };

  const handleItemClick = (item: string) => setCurrentRoute(item);

  /* ============================================================= */

  return (
    <div className="relative w-full h-full">
      {/* Brush Stroke Line */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 10 }}>
  <defs>
    <filter id="brush-texture">
      <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3" result="noise" />
      <feDisplacementMap in="SourceGraphic" in2="noise" scale="4" />
    </filter>
  </defs>

  {pathData && (
    <path
      ref={pathRef}
      key={"brush" + animationKey}
      d={pathData}
      fill="none"
      stroke={lineColor}
      strokeWidth={10 + Math.random() * 6}
      strokeLinecap="round"
      strokeLinejoin="round"
      opacity={0.9}
      strokeOpacity={0.9}
      strokeDasharray={pathLength}
      strokeDashoffset={pathLength}
      style={{
        vectorEffect: "non-scaling-stroke",
        filter: "url(#brush-texture)",
        animation: `animeDraw 0.55s cubic-bezier(0.55, 0, 0.35, 1) forwards`,
      }}
    />
  )}
</svg>


      <style jsx>{`
        @keyframes animeDraw {
          0% {
            stroke-dashoffset: var(--path-length);
            opacity: 0;
          }
          20% {
            opacity: 1;
          }
          100% {
            stroke-dashoffset: 0;
            opacity: 1;
          }
        }
      `}</style>

      {/* Menu Layout */}
      <div className="w-full h-full grid grid-cols-1 md:grid-cols-2 text-white font-semibold uppercase tracking-wider px-8 md:px-16">
        {/* LEFT SIDE */}
        <div className="flex flex-col justify-center items-start gap-12 md:gap-16">
          {leftItems.map((item, index) => (
            <span
              key={index}
              ref={(el) => { leftRefs.current[index] = el }}
              onClick={() => handleItemClick(item)}
              onMouseEnter={() => setHoveredItem({ side: "left", index })}
              onMouseLeave={() => setHoveredItem(null)}
              className={`text-5xl sm:text-6xl md:text-[7vw] lg:text-[6vw] xl:text-[5vw] hover:text-[#00E6C3] transition-colors duration-500 ease-out cursor-pointer text-left ${
                currentRoute === item ? "text-[#00E6C3]" : ""
              }`}
            >
              {item}
            </span>
          ))}
        </div>

        {/* RIGHT SIDE */}
        <div className="flex flex-col justify-center items-end gap-12 md:gap-16">
          {rightItems.map((item, index) => (
            <span
              key={index}
              ref={(el) => { rightRefs.current[index] = el }}
              onClick={() => handleItemClick(item)}
              onMouseEnter={() => setHoveredItem({ side: "right", index })}
              onMouseLeave={() => setHoveredItem(null)}
              className={`text-5xl sm:text-6xl md:text-[7vw] lg:text-[6vw] xl:text-[5vw] hover:text-[#00E6C3] transition-colors duration-500 ease-out cursor-pointer text-right ${
                currentRoute === item ? "text-[#00E6C3]" : ""
              }`}
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
