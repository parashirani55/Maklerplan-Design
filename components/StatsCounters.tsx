"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

export default function StatsCounters() {
  const stats = [
    { label: "Requests per day", value: 220, suffix: "" },
    { label: "Years of experience", value: 10, suffix: "+" },
    { label: "Employees", value: 5, suffix: "" },
    { label: "Clients / Partners", value: 171, suffix: "+" },
  ];

  return (
    <section className="relative w-full py-24 bg-gradient-to-br from-teal-50 via-emerald-50 to-white overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-teal-200 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-emerald-200 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(20,184,166,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(20,184,166,0.05)_1px,transparent_1px)] bg-[size:4rem_4rem]"></div>

      <div className="relative mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {stats.map((stat, i) => (
            <StatItem 
              key={i} 
              label={stat.label} 
              value={stat.value} 
              suffix={stat.suffix}
              index={i} 
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function StatItem({ label, value, suffix, index }: { label: string; value: number; suffix: string; index: number }) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;

    const duration = 2000; // 2 seconds
    const steps = 60;
    const stepValue = value / steps;
    const stepDuration = duration / steps;
    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      if (currentStep <= steps) {
        setCount(Math.min(Math.round(stepValue * currentStep), value));
      } else {
        setCount(value);
        clearInterval(timer);
      }
    }, stepDuration);

    return () => clearInterval(timer);
  }, [inView, value]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40, scale: 0.9 }}
      animate={{ 
        opacity: inView ? 1 : 0, 
        y: inView ? 0 : 40,
        scale: inView ? 1 : 0.9 
      }}
      transition={{ 
        duration: 0.7,
        delay: index * 0.15,
        ease: [0.21, 0.45, 0.27, 0.9]
      }}
      className="group relative flex flex-col items-center"
    >
      {/* Glow effect container */}
      <div className="absolute inset-0 bg-gradient-to-br from-teal-300/0 via-emerald-300/0 to-teal-400/0 group-hover:from-teal-300/30 group-hover:via-emerald-300/30 group-hover:to-teal-400/30 rounded-2xl blur-xl transition-all duration-700"></div>
      
      {/* Card */}
      <div className="relative bg-white/80 backdrop-blur-sm border border-teal-200/50 rounded-2xl p-8 w-full transition-all duration-500 group-hover:bg-white group-hover:border-teal-300 group-hover:scale-105 group-hover:shadow-2xl group-hover:shadow-teal-500/20">
        {/* Number */}
        <div className="flex items-baseline justify-center mb-3">
          <span className="text-5xl md:text-6xl font-bold bg-gradient-to-br from-teal-600 via-teal-700 to-emerald-700 bg-clip-text text-transparent">
            {count}
          </span>
          {suffix && (
            <span className="text-3xl md:text-4xl font-bold bg-gradient-to-br from-teal-500 to-emerald-500 bg-clip-text text-transparent ml-1">
              {suffix}
            </span>
          )}
        </div>

        {/* Animated divider */}
        <div className="w-16 h-1 bg-gradient-to-r from-teal-400 via-emerald-400 to-teal-500 rounded-full mx-auto mb-3 opacity-60 group-hover:opacity-100 group-hover:w-full transition-all duration-500"></div>

        {/* Label */}
        <p className="text-sm md:text-base font-medium text-teal-700 group-hover:text-teal-900 transition-colors duration-300 leading-snug">
          {label}
        </p>

        {/* Corner accent */}
        <div className="absolute top-2 right-2 w-2 h-2 bg-gradient-to-br from-teal-400 to-emerald-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      </div>
    </motion.div>
  );
}