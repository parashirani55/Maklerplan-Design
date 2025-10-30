"use client";
import { useEffect, useRef } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import StatsCounters from "@/components/StatsCounters";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const footerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    // Hero text animation
    gsap.fromTo(
      heroRef.current,
      { opacity: 0, y: 60 },
      {
        opacity: 1,
        y: 0,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      }
    );

    // Stats section fade-in
    gsap.fromTo(
      statsRef.current,
      { opacity: 0, y: 100 },
      {
        opacity: 1,
        y: 0,
        duration: 1.5,
        ease: "power2.out",
        scrollTrigger: {
          trigger: statsRef.current,
          start: "top 85%",
          end: "bottom 40%",
          scrub: true,
        },
      }
    );

    // Footer subtle rise-in
    gsap.fromTo(
      footerRef.current,
      { opacity: 0, y: 80 },
      {
        opacity: 1,
        y: 0,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: footerRef.current,
          start: "top 90%",
          toggleActions: "play none none reverse",
        },
      }
    );
  }, []);

  return (
    <main className="relative min-h-screen flex flex-col justify-between bg-white text-[#003C3C]">
      <Navbar />

      {/* Hero Section */}
      <section
        ref={heroRef}
        className="h-screen flex flex-col items-center justify-center text-center bg-[#003C3C] text-white"
      >
        <h1 className="text-6xl md:text-7xl font-extrabold mb-6 tracking-tight">
          Welcome to <span className="text-teal-200">Maklerplan</span>
        </h1>
        <p className="text-xl text-white/70 max-w-2xl px-4 leading-relaxed">
          Your digital partner for intelligent and efficient broker solutions.
        </p>
      </section>

      {/* Stats Section */}
      <section ref={statsRef} className="bg-white text-[#003C3C]">
        <StatsCounters />
      </section>

      {/* Footer */}
      <footer ref={footerRef} className="bg-white text-[#003C3C]">
        <Footer />
      </footer>

      <ScrollToTop />
    </main>
  );
}
