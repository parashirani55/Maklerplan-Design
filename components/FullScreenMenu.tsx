"use client";

export default function FullScreenMenu() {
  const leftItems: string[] = ["Home", "About", "Services"];
  const rightItems: string[] = ["Projects", "Blog", "Contact"];

  return (
    <div className="w-full h-full grid grid-cols-1 md:grid-cols-2 text-white font-semibold uppercase tracking-wider px-8 md:px-16">
      {/* LEFT SIDE */}
      <div className="flex flex-col justify-center items-start gap-12 md:gap-16">
        {leftItems.map((item, index) => (
          <span
            key={index}
            className="text-5xl sm:text-6xl md:text-[7vw] lg:text-[6vw] xl:text-[5vw] hover:text-[#00E6C3] transition-all duration-300 cursor-pointer text-left"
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
            className="text-5xl sm:text-6xl md:text-[7vw] lg:text-[6vw] xl:text-[5vw] hover:text-[#00E6C3] transition-all duration-300 cursor-pointer text-right"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
