"use client";

import { useState, useEffect } from "react";
import Lottie from "lottie-react";
import { motion, AnimatePresence } from "framer-motion";

export default function PageLoader() {
  const [animationData, setAnimationData] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // ✅ Load Lottie JSON animation
    fetch("/animation/animation.json")
      .then((res) => res.json())
      .then((data) => setAnimationData(data))
      .catch((err) => console.error("Failed to load Lottie animation:", err));

    // ✅ Disable scrolling while loading
    document.body.style.overflow = "hidden";

    // ✅ Wait for all files to load completely
    const handleLoad = () => {
      // Always start from top
      window.scrollTo({ top: 0, behavior: "auto" });

      // Fade-out delay to match loader
      setTimeout(() => {
        setIsLoading(false);
        document.body.style.overflow = "auto"; // Re-enable scroll
      }, 4100); // same as your animation timer
    };

    if (document.readyState === "complete") {
      handleLoad();
    } else {
      window.addEventListener("load", handleLoad);
    }

    // Cleanup
    return () => {
      window.removeEventListener("load", handleLoad);
      document.body.style.overflow = "auto";
    };
  }, []);

  if (!animationData) return null; // wait until JSON loads

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#003C3C]"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: 'easeInOut' }}
        >
          <Lottie animationData={animationData} loop className="w-300 h-300" />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
