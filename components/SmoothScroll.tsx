"use client";
import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function SmoothScroll() {
  useEffect(() => {
    // Register GSAP plugin
    gsap.registerPlugin(ScrollTrigger);

    // Initialize Lenis
    const lenis = new Lenis({
      duration: 1.6,
      smoothWheel: true,
      touchMultiplier: 1.2,
      gestureOrientation: "vertical",
      easing: (t: number) => 1 - Math.pow(2, -10 * t),
    });

    // Connect Lenis scroll updates to GSAP ScrollTrigger
    lenis.on("scroll", ScrollTrigger.update);

    // Use GSAP's internal ticker for sync
    gsap.ticker.add((time) => {
      lenis.raf(time * 1000); // GSAP’s time is in seconds, Lenis expects ms
    });

    // Disable GSAP’s lag smoothing (it conflicts with Lenis’ timing)
    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.destroy();
      gsap.ticker.remove(() => {});
    };
  }, []);

  return null;
}
