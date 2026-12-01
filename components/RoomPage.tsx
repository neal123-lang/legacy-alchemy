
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
    <main className="relative bg-[#eae3d5] text-[#292820]">

      {/* ========================================
          EDITORIAL SPLIT SCREEN
          LEFT: STICKY IMAGE
          RIGHT: SCROLLING CONTENT
      ======================================== */}

      
{/* EDITORIAL SPLIT SCREEN */}

<section className="relative w-full">

  <div className="grid lg:grid-cols-[45%_55%]">

    {/* LEFT — STICKY IMAGE */}

    <div className="relative lg:sticky lg:top-[100px] lg:h-[calc(100vh-100px)] lg:self-start">

      <div className="group relative h-[55vh] min-h-[400px] overflow-hidden bg-[#d8cabb] lg:h-full">

        {image && (
          <Image
            src={image}
            alt={alt || title}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 45vw"
            className="object-cover object-center transition-transform duration-[1800ms] ease-out group-hover:scale-[1.025]"
          />
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/10" />

        <div className="absolute bottom-9 left-8 right-8 sm:bottom-12 sm:left-10">
          <span className="block text-[9px] tracking-[0.28em] text-white/90">
            THE HOUSE OF LEGACY ALCHEMY™
          </span>

          <div className="mt-5 flex items-center gap-3">
            <span className="h-px w-10 bg-[#d3b88d]" />
            <span className="text-[9px] tracking-[0.2em] text-white/90">
              {imageCaption}
            </span>
          </div>
        </div>

      </div>
    </div>


    {/* RIGHT — SCROLLING CONTENT */}

    <div className="relative min-h-screen px-7 pb-24 pt-20 sm:px-12 sm:pt-28 lg:min-h-[calc(100vh-112px)] lg:px-[10%] lg:pb-28 lg:pt-20 xl:px-[12%]">

      <div className="mx-auto max-w-[760px]">

        {/* Breadcrumb */}

        <div className="mb-16 flex items-center gap-3 text-[9px] uppercase tracking-[0.22em] text-[#968b78]">
          <Link href="/" className="hover:text-[#a58b60]">
            The House
          </Link>
          <span>/</span>
          <span className="text-[#a58b60]">{title}</span>
        </div>

        {/* Eyebrow */}

        <div className="flex items-center gap-4 text-[9px] tracking-[0.3em] text-[#a58b60]">
          <span className="h-px w-10 bg-[#a58b60]" />
          {eyebrow}
        </div>

        {/* Heading */}

        <h1 className="mt-10 max-w-[700px] serif text-[clamp(3.5rem,6vw,6.5rem)] font-normal leading-[0.98] tracking-[-0.045em] text-[#292820]">
          {title}
        </h1>

        {/* Divider */}

        <div className="my-12 flex items-center gap-5">
          <span className="h-px w-16 bg-[#a58b60]" />
          <span className="serif text-xl text-[#a58b60]">✳</span>
          <span className="h-px flex-1 bg-[#b8aa94]/50" />
        </div>

        {/* Editorial copy */}

        <div className="space-y-8">
          {lines.map((line, i) => (
            <p
              key={i}
              className={
                line.length < 58 && i % 5 === 0
                  ? "serif text-2xl italic leading-relaxed text-[#9b815b] sm:text-3xl"
                  : "text-sm font-light leading-[2.15] text-[#70695d] sm:text-[15px]"
              }
            >
              {line}
            </p>
          ))}
        </div>

        {/* Closing statement */}

        <div className="mt-16 flex items-center gap-5">
          <span className="h-px w-12 bg-[#a58b60]" />
          <span className="serif text-lg italic text-[#a58b60]">
            The journey is yours.
          </span>
        </div>

      </div>
    </div>

  </div>
</section>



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

                <h2 className="max-w-[800px] serif text-6xl font-normal leading-[0.95] tracking-[-0.04em] sm:text-7xl lg:text-[90px]">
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

                    <span className="serif text-lg text-[#a58b60]">
                      0{i + 1}
                    </span>

                    <span className="text-lg text-[#a58b60] transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1">
                      ↗
                    </span>

                  </div>

                  <div className="mt-9 flex items-end justify-between gap-4">

                    <h3 className="max-w-[420px] serif text-3xl font-normal leading-tight text-[#eee7d9] transition-colors duration-300 group-hover:text-[#c5a777] sm:text-4xl">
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

                <p className="mt-3 serif text-2xl italic text-[#b99b6c]">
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
