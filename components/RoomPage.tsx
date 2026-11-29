
import Image from "next/image";
import Link from "next/link";

type RoomLink = {
  label: string;
  href: string;
};

type RoomPageProps = {
  title: string;
  eyebrow?: string;
  lines: string[];
  image?: string;
  alt?: string;
  imageCaption?: string;
  links?: RoomLink[];
};

export function RoomPage({
  title,
  eyebrow = "A JOURNEY THROUGH THE HOUSE",
  lines,
  image,
  alt,
  imageCaption = "A MOMENT ALONG THE JOURNEY",
  links = [],
}: RoomPageProps) {
  return (
    <main className="overflow-hidden bg-[#eae3d5] text-[#292820]">

      {/* ========================================
          EDITORIAL INTRODUCTION
      ======================================== */}

      <section className="relative px-7 pb-24 pt-28 sm:px-12 sm:pb-32 sm:pt-36 lg:px-[12%] lg:pb-40 lg:pt-40">

        {/* Decorative background number */}
        <span className="pointer-events-none absolute right-[-20px] top-20 select-none font-serif text-[240px] leading-none text-[#a58b60]/[0.045] sm:right-10 sm:text-[340px] lg:right-[8%] lg:top-16 lg:text-[440px]">
          01
        </span>

        <div className="relative mx-auto max-w-[1400px]">

          {/* Breadcrumb */}
          <div className="mb-16 flex flex-wrap items-center gap-3 text-[8px] uppercase tracking-[0.25em] text-[#968b78] sm:mb-24">
            <Link
              href="/"
              className="transition-colors hover:text-[#a58b60]"
            >
              The House
            </Link>
            <span className="text-[#b69b70]">/</span>
            <span className="text-[#a58b60]">{title}</span>
          </div>

          {/* Eyebrow */}
          <div className="flex items-center gap-4 text-[9px] font-medium tracking-[0.3em] text-[#a58b60]">
            <span className="h-px w-10 bg-[#a58b60]" />
            {eyebrow}
          </div>

          {/* Main title */}
          <h1 className="relative mt-10 max-w-[1100px] font-serif text-[clamp(4.5rem,11vw,11rem)] font-normal leading-[0.83] tracking-[-0.055em] text-[#292820]">
            {title}
            <span className="ml-2 align-top font-serif text-2xl text-[#a58b60] sm:text-4xl">
              .
            </span>
          </h1>

          {/* Decorative divider */}
          <div className="my-16 flex items-center gap-5 sm:my-20">
            <span className="h-px w-16 bg-[#a58b60]" />
            <span className="font-serif text-xl text-[#a58b60]">✳</span>
            <span className="h-px flex-1 bg-[#b8aa94]/50" />
          </div>

          {/* Editorial copy */}
          <div className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-24">

            <div className="flex flex-col justify-between">
              <div>
                <span className="text-[9px] tracking-[0.25em] text-[#a58b60]">
                  THE BEGINNING OF SOMETHING MEANINGFUL
                </span>
              </div>

              <div className="mt-10 hidden lg:block">
                <span className="block font-serif text-5xl text-[#a58b60]/60">
                  ❧
                </span>
                <span className="mt-5 block text-[8px] tracking-[0.25em] text-[#968b78]">
                  A STORY UNFOLDS
                </span>
              </div>
            </div>

            <div className="max-w-[760px]">

              <div className="space-y-7">
                {lines.map((line, i) => {
                  const isQuiet =
                    line.length < 58 && i % 5 === 0;

                  return (
                    <p
                      key={i}
                      className={
                        isQuiet
                          ? "font-serif text-2xl italic leading-relaxed text-[#9b815b] sm:text-3xl"
                          : "text-[14px] font-light leading-[2.15] text-[#70695d] sm:text-[15px] sm:leading-[2.2]"
                      }
                    >
                      {line}
                    </p>
                  );
                })}
              </div>

              <div className="mt-16 flex items-center gap-5">
                <span className="h-px w-12 bg-[#a58b60]" />
                <span className="font-serif text-lg italic text-[#a58b60]">
                  The journey is yours.
                </span>
              </div>
            </div>
          </div>

          {/* Bottom metadata */}
          <div className="mt-24 flex flex-wrap justify-between gap-5 border-t border-[#b8aa94]/50 pt-6 text-[8px] tracking-[0.23em] text-[#998e7d]">
            <span>THE HOUSE OF LEGACY ALCHEMY™</span>
            <span>AN INVITATION TO EXPLORE</span>
          </div>
        </div>
      </section>

      {/* ========================================
          CINEMATIC FULL-BLEED IMAGE
      ======================================== */}

      {image && (
        <section className="bg-[#25251f]">
          <div className="group relative h-[65vh] min-h-[430px] max-h-[850px] overflow-hidden sm:h-[75vh] lg:h-[85vh]">

            <Image
              src={image}
              alt={alt || ""}
              fill
              priority
              sizes="100vw"
              className="object-cover transition-transform duration-[1800ms] ease-out group-hover:scale-[1.035]"
            />

            {/* Cinematic overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/10" />

            <div className="absolute inset-0 bg-gradient-to-r from-black/15 via-transparent to-transparent" />

            {/* Image content */}
            <div className="absolute bottom-10 left-7 right-7 flex flex-col justify-between gap-6 sm:bottom-14 sm:left-12 sm:right-12 lg:bottom-16 lg:left-[10%] lg:right-[10%] lg:flex-row lg:items-end">

              <div>
                <span className="mb-5 block text-[8px] tracking-[0.3em] text-[#d3b88d]">
                  THE PILGRIMAGE · 01
                </span>

                <h2 className="max-w-[750px] font-serif text-4xl font-normal leading-[1.05] text-white sm:text-6xl lg:text-7xl">
                  The beauty is in
                  <br />
                  the becoming.
                </h2>
              </div>

              <div className="flex items-center gap-4 text-[8px] tracking-[0.22em] text-white/80">
                <span className="h-px w-9 bg-[#d3b88d]" />
                {imageCaption}
              </div>
            </div>

            {/* Image frame index */}
            <span className="absolute right-7 top-10 text-[8px] tracking-[0.25em] text-white/80 sm:right-12">
              A VISUAL REFLECTION
            </span>
          </div>
        </section>
      )}

      {/* ========================================
          EXPLORE THE NEXT CHAPTERS
      ======================================== */}

      {links.length > 0 && (
        <section className="relative bg-[#25251f] px-7 pb-28 pt-28 text-[#eee7d9] sm:px-12 sm:pb-36 sm:pt-36 lg:px-[10%]">

          <div className="mx-auto max-w-[1450px]">

            {/* Section heading */}
            <div className="mb-16 flex flex-col justify-between gap-8 lg:mb-24 lg:flex-row lg:items-end">

              <div>
                <div className="mb-7 flex items-center gap-4 text-[9px] tracking-[0.28em] text-[#b59b70]">
                  <span className="h-px w-9 bg-[#b59b70]" />
                  CONTINUE YOUR JOURNEY
                </div>

                <h2 className="max-w-[800px] font-serif text-6xl font-normal leading-[0.95] tracking-[-0.04em] sm:text-7xl lg:text-[90px]">
                  There is more
                  <br />
                  <em className="text-[#b99b6c]">
                    to discover.
                  </em>
                </h2>
              </div>

              <p className="max-w-[280px] text-[11px] font-light leading-7 text-[#a49c8d]">
                Every path holds a story. Every story has the power to take
                you somewhere new.
              </p>
            </div>

            {/* Navigation cards */}
            <div className="grid grid-cols-1 border-t border-white/15 md:grid-cols-2">

              {links.map((link, i) => (
                <Link
                  href={link.href}
                  key={link.href}
                  className={`group flex min-h-[170px] flex-col justify-between border-b border-white/15 py-9 transition-colors duration-500 hover:bg-white/[0.035] sm:min-h-[190px] sm:px-7 ${
                    i % 2 === 0
                      ? "md:border-r md:border-r-white/15 md:pr-12"
                      : "md:pl-12"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-serif text-lg text-[#a58b60]">
                      0{i + 1}
                    </span>

                    <span className="text-lg text-[#a58b60] transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1">
                      ↗
                    </span>
                  </div>

                  <div className="mt-9 flex items-end justify-between gap-4">
                    <h3 className="max-w-[420px] font-serif text-3xl font-normal leading-tight text-[#eee7d9] transition-colors duration-300 group-hover:text-[#c5a777] sm:text-4xl">
                      {link.label}
                    </h3>

                    <span className="mb-2 hidden text-[8px] uppercase tracking-[0.2em] text-[#9d927e] transition-colors group-hover:text-[#c5a777] sm:block">
                      EXPLORE
                    </span>
                  </div>
                </Link>
              ))}
            </div>

            {/* Closing statement */}
            <div className="mt-24 flex flex-col justify-between gap-7 border-t border-white/15 pt-8 sm:flex-row sm:items-center">

              <div>
                <span className="text-[8px] tracking-[0.25em] text-[#9c927f]">
                  THE HOUSE OF LEGACY ALCHEMY™
                </span>

                <p className="mt-3 font-serif text-2xl italic text-[#b99b6c]">
                  Walk with intention.
                </p>
              </div>

              <Link
                href="/"
                className="group inline-flex items-center gap-5 text-[9px] uppercase tracking-[0.2em] text-[#d5c7ae] transition-colors hover:text-[#c5a777]"
              >
                Return to the House
                <span className="text-lg transition-transform duration-300 group-hover:-translate-x-2">
                  ←
                </span>
              </Link>
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
