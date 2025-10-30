import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import StatsCounters from "@/components/StatsCounters";

export default function Home() {
  return (
    <main className="relative min-h-screen flex flex-col justify-between">
      <Navbar />
      

      {/* Hero Section */}
      <section className="h-screen flex flex-col items-center justify-center text-center bg-[#003C3C] text-white">
        <h1 className="text-6xl md:text-7xl font-extrabold mb-6 tracking-tight">
          Welcome to <span className="text-teal-200">Maklerplan</span>
        </h1>
        <p className="text-xl text-white/70 max-w-2xl px-4 leading-relaxed">
          Your digital partner for intelligent and efficient broker solutions.
        </p>
      </section>
      <StatsCounters />
      <Footer />
      <ScrollToTop />
    </main>
  );
}
