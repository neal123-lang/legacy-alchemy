
"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navigation = [
  { label: "The House", href: "/" },
  { label: "Pilgrimage", href: "/pilgrimage" },
  { label: "Remembrance", href: "/book" },
  { label: "The Hearth", href: "/hearth" },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string) => pathname === href;

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b border-[#b49a70]/20 bg-[#25251f]/95 text-[#eee7d9] backdrop-blur-xl">

        <div className="mx-auto flex h-[82px] max-w-[1800px] items-center justify-between px-6 sm:px-10 lg:h-[100px] lg:px-[8%]">

          {/* BRAND IDENTITY */}
          <Link
            href="/"
            onClick={() => setMenuOpen(false)}
            className="group relative z-[60] flex flex-col leading-none"
          >
            <span className="font-serif text-[19px] tracking-[0.17em] text-[#eee7d9] transition-colors duration-300 group-hover:text-[#c4a777] sm:text-[22px]">
              THE HOUSE OF
            </span>

            <span className="mt-[6px] font-serif text-[15px] tracking-[0.24em] text-[#b69b6e] sm:text-[17px]">
              LEGACY ALCHEMY
              <sup className="ml-1 text-[8px]">™</sup>
            </span>

            <span className="mt-[7px] text-[7px] tracking-[0.32em] text-[#968d7d]">
              A HOUSE OF MEANING & MEMORY
            </span>
          </Link>

          {/* DESKTOP NAVIGATION */}
          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-9 xl:flex"
          >
            {navigation.map((item, index) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={`group relative py-3 text-[9px] uppercase tracking-[0.19em] transition-colors duration-300 ${
                  isActive(item.href)
                    ? "text-[#c4a777]"
                    : "text-[#d1c9bb] hover:text-[#c4a777]"
                }`}
              >
                {item.label}

                <span
                  className={`absolute bottom-0 left-0 h-px bg-[#b69b6e] transition-all duration-500 ${
                    isActive(item.href)
                      ? "w-full"
                      : "w-0 group-hover:w-full"
                  }`}
                />
              </Link>
            ))}
          </nav>

          {/* RIGHT SIDE ACTION */}
          <div className="flex items-center gap-5">

            <Link
              href="/#house"
              className="hidden items-center gap-5 border border-[#a58b60]/60 px-5 py-3 text-[8px] uppercase tracking-[0.2em] text-[#d9c5a1] transition-all duration-500 hover:border-[#d2b787] hover:bg-[#a58b60]/10 md:inline-flex"
            >
              Enter the House
              <span className="text-base transition-transform duration-300 group-hover:translate-x-1">
                ↗
              </span>
            </Link>

            {/* MOBILE MENU BUTTON */}
            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? "Close navigation" : "Open navigation"}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              className="relative z-[60] flex h-11 w-11 flex-col items-center justify-center gap-[6px] border border-[#a58b60]/40 transition-colors duration-300 hover:border-[#c4a777] xl:hidden"
            >
              <span
                className={`h-px w-5 bg-[#d9c5a1] transition-all duration-300 ${
                  menuOpen ? "translate-y-[3.5px] rotate-45" : ""
                }`}
              />

              <span
                className={`h-px w-5 bg-[#d9c5a1] transition-all duration-300 ${
                  menuOpen ? "-translate-y-[3.5px] -rotate-45" : ""
                }`}
              />
            </button>
          </div>
        </div>

        {/* GOLD ACCENT LINE */}
        <div className="h-px w-full bg-gradient-to-r from-transparent via-[#a58b60]/50 to-transparent" />
      </header>

      {/* ==================================
          MOBILE FULL-SCREEN NAVIGATION
      ================================== */}

      <div
        id="mobile-navigation"
        aria-hidden={!menuOpen}
        className={`fixed inset-0 z-40 flex flex-col justify-center overflow-y-auto bg-[#25251f] px-8 pt-28 transition-all duration-500 ease-in-out xl:hidden ${
          menuOpen
            ? "visible translate-y-0 opacity-100"
            : "invisible -translate-y-3 opacity-0 pointer-events-none"
        }`}
      >
        {/* Decorative background number */}
        <span className="pointer-events-none absolute right-[-25px] top-1/2 -translate-y-1/2 font-serif text-[250px] leading-none text-white/[0.025]">
          H
        </span>

        <div className="relative z-10 mx-auto w-full max-w-xl">

          <div className="mb-12 flex items-center gap-4 text-[9px] tracking-[0.3em] text-[#b69b6e]">
            <span className="h-px w-8 bg-[#b69b6e]" />
            EXPLORE THE HOUSE
          </div>

          <nav aria-label="Mobile navigation" className="flex flex-col">
            {navigation.map((item, index) => (
              <Link
                key={item.href}
                href={item.href}
                tabIndex={menuOpen ? 0 : -1}
                aria-current={isActive(item.href) ? "page" : undefined}
                onClick={() => setMenuOpen(false)}
                className={`group flex items-center justify-between border-b border-white/10 py-6 transition-all duration-300 ${
                  isActive(item.href)
                    ? "text-[#c4a777]"
                    : "text-[#eee7d9] hover:pl-3 hover:text-[#c4a777]"
                }`}
              >
                <div className="flex items-center gap-6">
                  <span className="font-serif text-sm text-[#a58b60]">
                    0{index + 1}
                  </span>

                  <span className="font-serif text-4xl font-normal tracking-tight sm:text-5xl">
                    {item.label}
                  </span>
                </div>

                <span className="text-xl text-[#a58b60] transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1">
                  ↗
                </span>
              </Link>
            ))}
          </nav>

          <div className="mt-14 flex flex-col gap-5">
            <span className="text-[9px] tracking-[0.25em] text-[#a59b89]">
              A HOUSE OF MEANING & MEMORY
            </span>

            <span className="font-serif text-xl italic text-[#c4a777]">
              Come as you are. Leave with a story.
            </span>
          </div>

          <div className="mt-20 border-t border-white/10 pt-6 text-[8px] tracking-[0.25em] text-[#837c70]">
            THE HOUSE OF LEGACY ALCHEMY™
          </div>
        </div>
      </div>
    </>
  );
}
