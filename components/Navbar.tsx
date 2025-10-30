"use client";

import { useState } from "react";
import { ArrowDown, X ,MenuIcon } from "lucide-react";
import FullScreenMenu from "./FullScreenMenu";
import Image from "next/image"; 

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  return (
    <>
      {/* Navbar */}
      <nav
        className={`fixed top-0 left-0 w-full flex items-center justify-between px-8 py-4 z-50 transition-all duration-500 ${
          menuOpen
            ? "bg-transparent"
            : "bg-white/95 backdrop-blur-xl shadow-[0_4px_30px_rgba(0,0,0,0.08)]"
        }`}
      >
        {/* Left: Logo */}
        <div
          className={`flex items-center gap-3 transition-all duration-500 ${
            menuOpen
              ? "bg-white rounded-2xl p-3 shadow-[0_0_20px_rgba(0,60,60,0.25)] border border-[#dceeee]"
              : ""
          }`}
        >
          <Image
            src="/nav/logo.svg"
            alt="Maklerplan Logo"
            width={220}
            height={60}
            priority
            className="object-contain select-none transition-all duration-500"
          />
        </div>

        {/* Right: Register Now + Menu Button */}
        <div className="flex items-center gap-4">
          {/* Register Now Button */}
          <button
            className="group relative px-8 py-3.5 rounded-2xl overflow-hidden transition-all duration-500 hover:scale-105"
            style={{
              backgroundColor: menuOpen ? "rgba(255,255,255,0.95)" : "rgba(0,60,60,0.95)",
              boxShadow: menuOpen
                ? "0 8px 32px rgba(255,255,255,0.3), inset 0 1px 2px rgba(0,60,60,0.1)"
                : "0 8px 32px rgba(0,60,60,0.25), inset 0 1px 2px rgba(255,255,255,0.1)",
            }}
          >
            {/* Animated background gradient */}
            <div
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              style={{
                background: menuOpen
                  ? "linear-gradient(135deg, rgba(0,230,195,0.2) 0%, rgba(0,60,60,0.1) 100%)"
                  : "linear-gradient(135deg, rgba(0,230,195,0.3) 0%, rgba(255,255,255,0.1) 100%)",
              }}
            />
            
            {/* Shimmer effect */}
            <div
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              style={{
                background:
                  "linear-gradient(110deg, transparent 25%, rgba(255,255,255,0.3) 50%, transparent 75%)",
                backgroundSize: "200% 100%",
                animation: "shimmer 2s infinite",
              }}
            />

            {/* Button text */}
            <span
              className="relative z-10 font-semibold text-base tracking-wide transition-colors duration-300"
              style={{
                color: menuOpen ? "#003C3C" : "#FFFFFF",
              }}
            >
              Register Now
            </span>

            {/* Hover border effect */}
            <div
              className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{
                border: menuOpen ? "1px solid rgba(0,60,60,0.2)" : "1px solid rgba(255,255,255,0.3)",
              }}
            />
          </button>

            {/* Enhanced Glassmorphic Menu Button */}
          <button
          onClick={() => setMenuOpen((prev) => !prev)}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          aria-label="Toggle menu"
          className="relative w-16 h-16 flex items-center justify-center cursor-pointer rounded-3xl overflow-visible group"
          style={{
            transform: menuOpen ? "scale(1.05)" : "scale(1)",
            transition: "transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)",
          }}
        >
          {/* Outer Glow Effect */}
          <div
            className="absolute inset-0 rounded-3xl transition-all duration-500"
            style={{
              background: menuOpen
                ? "radial-gradient(circle, rgba(0,60,60,0.15) 0%, transparent 70%)"
                : "radial-gradient(circle, rgba(0,60,60,0.08) 0%, transparent 70%)",
              transform: isHovered || menuOpen ? "scale(1.4)" : "scale(1)",
              opacity: isHovered || menuOpen ? 1 : 0,
            }}
          />

          {/* Main Button Container */}
          <div
            className="relative w-full h-full rounded-3xl backdrop-blur-xl border transition-all duration-500"
            style={{
              backgroundColor: menuOpen
                ? "rgba(0, 60, 60, 0.95)"
                : "rgba(255, 255, 255, 0.4)",
              borderColor: menuOpen
                ? "rgba(255, 255, 255, 0.2)"
                : "rgba(0, 60, 60, 0.15)",
              boxShadow: menuOpen
                ? "0 20px 60px rgba(0, 60, 60, 0.4), inset 0 1px 2px rgba(255,255,255,0.1)"
                : isHovered
                ? "0 12px 40px rgba(0, 60, 60, 0.15), inset 0 1px 2px rgba(255,255,255,0.3)"
                : "0 8px 32px rgba(0, 60, 60, 0.1), inset 0 1px 2px rgba(255,255,255,0.2)",
              transform: isHovered && !menuOpen ? "translateY(-2px)" : "translateY(0)",
            }}
          >
            {/* Animated Background Layers */}
            <div className="absolute inset-0 overflow-hidden rounded-3xl">
              {/* Rotating Square 1 */}
              <div
                className="absolute top-1/2 left-1/2 w-12 h-12 -ml-6 -mt-6 rounded-xl transition-all duration-700"
                style={{
                  background: menuOpen
                    ? "linear-gradient(135deg, rgba(255,255,255,0.15) 0%, rgba(255,255,255,0.05) 100%)"
                    : "linear-gradient(135deg, rgba(0,60,60,0.08) 0%, rgba(0,60,60,0.03) 100%)",
                  transform: `rotate(${menuOpen ? 225 : 45}deg) scale(${
                    menuOpen ? 1.2 : isHovered ? 1.1 : 1
                  })`,
                }}
              />

              {/* Rotating Square 2 - Counter rotation */}
              <div
                className="absolute top-1/2 left-1/2 w-8 h-8 -ml-4 -mt-4 rounded-lg transition-all duration-700"
                style={{
                  background: menuOpen
                    ? "linear-gradient(45deg, rgba(255,255,255,0.2) 0%, rgba(255,255,255,0.1) 100%)"
                    : "linear-gradient(45deg, rgba(0,60,60,0.12) 0%, rgba(0,60,60,0.06) 100%)",
                  transform: `rotate(${menuOpen ? -135 : -45}deg) scale(${
                    menuOpen ? 0.9 : isHovered ? 1.15 : 1
                  })`,
                  transitionDelay: "0.05s",
                }}
              />

              {/* Center Circle - Pops in/out */}
              <div
                className="absolute top-1/2 left-1/2 w-10 h-10 -ml-5 -mt-5 rounded-2xl transition-all duration-500"
                style={{
                  backgroundColor: menuOpen
                    ? "rgba(255, 255, 255, 0.12)"
                    : "rgba(255, 255, 255, 0.6)",
                  transform: `scale(${menuOpen ? 0.8 : isHovered ? 1.05 : 0.95})`,
                  opacity: menuOpen ? 0.8 : 1,
                  transitionDelay: "0.1s",
                }}
              />
            </div>

            {/* Icon Container */}
            <div className="absolute inset-0 flex items-center justify-center">
              {/* Arrow Down Icon */}
              <div
                className="absolute transition-all duration-500"
                style={{
                  transform: menuOpen
                    ? "rotate(180deg) scale(0.8)"
                    : `rotate(0deg) scale(${isHovered ? 1.1 : 1})`,
                  opacity: menuOpen ? 0 : 1,
                }}
              >
                <MenuIcon
                  className="w-7 h-7 transition-all duration-300"
                  style={{
                    color: menuOpen ? "#FFFFFF" : "#003C3C",
                    strokeWidth: 2.5,
                  }}
                />
              </div>

              {/* X Close Icon */}
              <div
                className="absolute transition-all duration-500"
                style={{
                  transform: menuOpen
                    ? "rotate(90deg) scale(1)"
                    : "rotate(-90deg) scale(0.8)",
                  opacity: menuOpen ? 1 : 0,
                }}
              >
                <X
                  className="w-7 h-7 transition-all duration-300"
                  style={{
                    color: "#FFFFFF",
                    strokeWidth: 2.5,
                  }}
                />
              </div>
            </div>

            {/* Shimmer Effect on Hover */}
            {!menuOpen && isHovered && (
              <div
                className="absolute inset-0 rounded-3xl pointer-events-none"
                style={{
                  background:
                    "linear-gradient(110deg, transparent 25%, rgba(255,255,255,0.4) 50%, transparent 75%)",
                  backgroundSize: "200% 100%",
                  animation: "shimmer 1.5s infinite",
                }}
              />
            )}
          </div>
        </button>
        </div>
      </nav>

      {/* Fullscreen Menu */}
      <div
        className="fixed inset-0 bg-[#003C3C] flex items-center justify-center z-40 transition-all duration-700"
        style={{
          transform: menuOpen ? "translateY(0%)" : "translateY(-100%)",
          opacity: menuOpen ? 1 : 0,
          pointerEvents: menuOpen ? "auto" : "none",
        }}
      >
        <FullScreenMenu />
      </div>

      <style jsx>{`
        @keyframes shimmer {
          0% {
            background-position: -200% 0;
          }
          100% {
            background-position: 200% 0;
          }
        }
      `}</style>
    </>
  );
}