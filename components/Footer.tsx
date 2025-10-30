"use client";

import Image from "next/image";
import Link from "next/link";
import { Mail, Phone, MapPin, ArrowRight } from "lucide-react";

export default function Footer() {
  const navigationLinks = [
    { label: "Home", href: "/" },
    { label: "Portal", href: "/portal" },
    { label: "Terms & Conditions", href: "/agb" },
    { label: "Privacy Policy", href: "/datenschutz" },
    { label: "Imprint", href: "/impressum" },
  ];

  return (
    <footer className="relative bg-gradient-to-br from-[#003C3C] via-[#004545] to-[#003C3C] text-white overflow-hidden w-full">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-[#00E6C3] rounded-full blur-[120px] animate-pulse"></div>
        <div
          className="absolute bottom-20 right-10 w-96 h-96 bg-[#007C7C] rounded-full blur-[150px] animate-pulse"
          style={{ animationDelay: "1s" }}
        ></div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 w-full py-16 px-8 md:px-12">
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Column 1: About & Logo */}
          <div className="lg:col-span-2">
            <div className="mb-6 bg-white rounded-2xl p-4 inline-block shadow-[0_8px_32px_rgba(0,230,195,0.15)]">
              <Image
                src="/nav/logo.svg"
                alt="Maklerplan Logo"
                width={220}
                height={60}
                className="object-contain"
              />
            </div>
            <h3 className="text-xl font-bold mb-4 text-[#00E6C3]">
              About Maklerplan
            </h3>
            <p className="text-sm leading-relaxed text-gray-300 mb-6 max-w-3xl">
              Are you an ambitious real estate agent looking to gain more new
              clients? Do you have limited time for sustainable property owner
              acquisition? Then you're in the right place! As experts in
              professional lead generation, we help you attract new property
              owners in your region and build lasting relationships with them.
            </p>

            <button className="group relative px-8 py-3 rounded-xl overflow-hidden bg-[#00E6C3] text-[#003C3C] font-semibold transition-all duration-300 hover:scale-105 hover:shadow-[0_8px_32px_rgba(0,230,195,0.4)]">
              <span className="relative z-10 flex items-center gap-2">
                Get Started
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
              </span>
              <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
            </button>
          </div>

          {/* Column 2: Contact */}
          <div>
            <h3 className="text-xl font-bold mb-6 text-[#00E6C3]">Contact</h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3 group">
                <div className="mt-1 p-2 rounded-lg bg-white/10 backdrop-blur-sm group-hover:bg-[#00E6C3]/20 transition-colors duration-300">
                  <MapPin className="w-4 h-4 text-[#00E6C3]" />
                </div>
                <div className="text-sm text-gray-300">
                  <p className="font-medium text-white">Maklerplan GmbH</p>
                  <p>Grafenauweg 8</p>
                  <p>6300 Zug</p>
                  <p>Switzerland</p>
                </div>
              </div>

              <a
                href="tel:+41415106100"
                className="flex items-center gap-3 group cursor-pointer"
              >
                <div className="p-2 rounded-lg bg-white/10 backdrop-blur-sm group-hover:bg-[#00E6C3]/20 transition-colors duration-300">
                  <Phone className="w-4 h-4 text-[#00E6C3]" />
                </div>
                <div className="text-sm">
                  <p className="text-gray-400 text-xs">Phone</p>
                  <p className="font-medium text-white group-hover:text-[#00E6C3] transition-colors duration-300">
                    +41 41 510 61 00
                  </p>
                </div>
              </a>

              <a
                href="mailto:sales@maklerplan.ch"
                className="flex items-center gap-3 group cursor-pointer"
              >
                <div className="p-2 rounded-lg bg-white/10 backdrop-blur-sm group-hover:bg-[#00E6C3]/20 transition-colors duration-300">
                  <Mail className="w-4 h-4 text-[#00E6C3]" />
                </div>
                <div className="text-sm">
                  <p className="text-gray-400 text-xs">Email</p>
                  <p className="font-medium text-white group-hover:text-[#00E6C3] transition-colors duration-300">
                    sales@maklerplan.ch
                  </p>
                </div>
              </a>
            </div>
          </div>

          {/* Column 3: Navigation */}
          <div>
            <h3 className="text-xl font-bold mb-6 text-[#00E6C3]">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {navigationLinks.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="group flex items-center gap-2 text-sm text-gray-300 hover:text-[#00E6C3] transition-all duration-300"
                  >
                    <span className="w-0 h-0.5 bg-[#00E6C3] group-hover:w-4 transition-all duration-300"></span>
                    <span className="group-hover:translate-x-1 transition-transform duration-300">
                      {item.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-white/20 to-transparent mb-8"></div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-sm text-gray-400 text-center md:text-left">
            © {new Date().getFullYear()} Maklerplan GmbH. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <div className="px-4 py-2 rounded-lg bg-white/5 backdrop-blur-sm border border-white/10">
              <p className="text-xs text-gray-400">Trusted by 500+ Agents</p>
            </div>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="mt-8 p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10">
          <p className="text-xs text-gray-400 leading-relaxed">
            This site is not a part of the Facebook website or Facebook Inc.
            Additionally, this site is NOT endorsed by Facebook in any way.
            FACEBOOK is a trademark of FACEBOOK, Inc.
          </p>
        </div>
      </div>

      {/* Bottom Accent Line with Movement */}
      <div className="relative h-1 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[#00E6C3] via-[#007C7C] to-[#00E6C3] animate-[gradientMove_6s_linear_infinite]" />
      </div>
    </footer>
  );
}
