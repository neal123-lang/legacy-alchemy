
import Link from "next/link";

const footerLinks = [
  { label: "The House", href: "/" },
  { label: "The Pilgrimage", href: "/pilgrimage" },
  { label: "The Book of Remembrance", href: "/book" },
  { label: "The Hearth", href: "/hearth" },
  { label: "The Legacy", href: "/legacy" },
  { label: "Life from Home", href: "/life-from-home" },
  { label: "Is This Your Season?", href: "/season" },
  { label: "Come... Walk With Me", href: "/come-walk-with-me" },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#22221d] text-[#eee7d9]">

      {/* Decorative background details */}
      <div className="pointer-events-none absolute -right-40 -top-40 h-[550px] w-[550px] rounded-full border border-[#b59b70]/[0.08]" />
      <div className="pointer-events-none absolute -right-20 -top-20 h-[350px] w-[350px] rounded-full border border-[#b59b70]/[0.08]" />
      <div className="pointer-events-none absolute -bottom-48 -left-40 h-[450px] w-[450px] rounded-full border border-[#b59b70]/[0.07]" />

      <div className="relative mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-16">

        {/* Top identity strip */}
        <div className="flex flex-col justify-between gap-5 border-b border-white/10 py-8 sm:flex-row sm:items-center">

          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-[#b59b70]" />
            <span className="text-[8px] uppercase tracking-[0.32em] text-[#b59b70]">
              A HOUSE OF MEANING & MEMORY
            </span>
          </div>

          <span className="text-[8px] uppercase tracking-[0.2em] text-white/40">
            A PLACE TO RETURN
          </span>

        </div>

        {/* Main footer content */}
        <div className="grid gap-16 py-20 sm:py-24 lg:grid-cols-[1.4fr_0.8fr] lg:gap-24 lg:py-32">

          {/* Brand and statement */}
          <div className="max-w-[700px]">

            <span className="text-[9px] uppercase tracking-[0.3em] text-[#b59b70]">
              THE HOUSE OF LEGACY ALCHEMY™
            </span>

            <h2 className="mt-8 serif text-[clamp(3.4rem,7vw,7rem)] font-normal leading-[0.92] tracking-[-0.045em] text-[#f0e9dc]">
              A place to
              <br />
              <em className="text-[#b59b70]">return to.</em>
            </h2>

            <p className="mt-9 max-w-[390px] text-[12px] font-light leading-[2.1] text-[#aaa293] sm:text-sm">
              A space for remembering, becoming and finding your way
              back to what has always mattered.
            </p>

            <div className="mt-12 flex items-center gap-4">
              <span className="h-px w-12 bg-[#b59b70]/70" />
              <span className="serif text-lg italic text-[#b59b70]">
                The journey continues.
              </span>
            </div>

          </div>

          {/* Navigation */}
          <div className="lg:pt-5">

            <div className="mb-9 flex items-center gap-4">
              <span className="h-px w-8 bg-[#b59b70]" />
              <span className="text-[9px] uppercase tracking-[0.28em] text-[#b59b70]">
                FIND YOUR WAY
              </span>
            </div>

            <nav className="grid grid-cols-1 border-t border-white/10 sm:grid-cols-2 lg:grid-cols-1">

              {footerLinks.map((link, index) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="group flex items-center justify-between gap-4 border-b border-white/10 py-5 transition-all duration-500 hover:px-3"
                >
                  <div className="flex items-center gap-5">

                    <span className="serif text-xs text-[#a58b60]/70">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <span className="serif text-lg font-normal text-[#e8e0d2]/80 transition-colors duration-300 group-hover:text-[#c5a777]">
                      {link.label}
                    </span>

                  </div>

                  <span className="text-sm text-[#a58b60] opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100">
                    ↗
                  </span>

                </Link>
              ))}

            </nav>

          </div>

        </div>

        {/* Closing statement */}
        <div className="border-t border-white/10 py-12 sm:py-16">

          <div className="flex flex-col items-center text-center">

            <span className="serif text-3xl text-[#b59b70] sm:text-4xl">
              ✳
            </span>

            <p className="mt-5 max-w-[550px] serif text-xl italic leading-relaxed text-[#d5c7ae] sm:text-2xl">
              Some places are not simply visited.
              They become a part of who we are.
            </p>

          </div>

        </div>

        {/* Bottom legal bar */}
        <div className="flex flex-col justify-between gap-5 border-t border-white/10 py-7 sm:flex-row sm:items-center">

          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-5">

            <span className="text-[8px] uppercase tracking-[0.2em] text-white/45">
              © {new Date().getFullYear()} THE HOUSE OF LEGACY ALCHEMY™
            </span>

            <span className="hidden h-3 w-px bg-white/20 sm:block" />

            <span className="text-[8px] uppercase tracking-[0.18em] text-white/35">
              ALL RIGHTS RESERVED
            </span>

          </div>

          <Link
            href="/"
            className="group inline-flex items-center gap-3 text-[8px] uppercase tracking-[0.23em] text-[#b59b70] transition-colors hover:text-[#eee7d9]"
          >
            BACK TO THE BEGINNING
            <span className="transition-transform duration-300 group-hover:-translate-y-1">
              ↑
            </span>
          </Link>

        </div>

      </div>
    </footer>
  );
}
