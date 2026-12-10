
import Image from "next/image";
import Link from "next/link";
import copy from "@/lib/copy.json";

const c = copy as Record<string, string[]>;

export default function Page() {
  const keeper = c["keeper"] ?? [];
  const title = keeper[0] ?? "The Keeper of the Fire";
  const lines = keeper.slice(1);

  return (
    <main className="min-h-screen bg-[#f6f3ec] text-[#292820]">

      {/* EDITORIAL SPLIT-SCREEN */}
      <section className="relative w-full">

        <div className="grid lg:grid-cols-[45%_55%]">

          {/* LEFT — STICKY PORTRAIT */}
          <div className="relative lg:sticky lg:top-[112px] lg:h-[calc(100vh-112px)] lg:self-start">

            <div className="group relative h-[65vh] min-h-[440px] overflow-hidden bg-[#ded5c7] sm:h-[75vh] lg:h-full">

              <Image
                src="/images/keeper.png"
                alt="The Keeper of the Fire, seated in the Hearth"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover object-center transition-transform duration-[1800ms] ease-out group-hover:scale-[1.025]"
              />

              {/* Cinematic image treatment */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/10" />

              {/* Image identity */}
              <div className="absolute bottom-8 left-7 right-7 sm:bottom-12 sm:left-10">

                <span className="block text-[9px] uppercase tracking-[0.28em] text-white/80">
                  THE HOUSE OF LEGACY ALCHEMY™
                </span>

                <div className="mt-5 flex items-center gap-3">
                  <span className="h-px w-10 bg-[#c5a777]" />
                  <span className="text-[9px] uppercase tracking-[0.22em] text-white/90">
                    THE HEARTH
                  </span>
                </div>

                <p className="mt-4 serif text-2xl italic text-white sm:text-3xl">
                  The Keeper of the Fire
                </p>

              </div>
            </div>
          </div>

          {/* RIGHT — SCROLLING MANUSCRIPT */}
          <div className="relative px-7 pb-24 pt-12 sm:px-12 sm:pb-32 sm:pt-16 lg:min-h-screen lg:px-[10%] lg:pb-32 lg:pt-16 xl:px-[12%]">

            <div className="mx-auto max-w-[680px]">

              {/* Breadcrumb */}
              <div className="mb-16 flex items-center gap-3 text-[9px] uppercase tracking-[0.22em] text-[#968b78]">

                <Link
                  href="/"
                  className="transition-colors hover:text-[#a58b60]"
                >
                  The House
                </Link>

                <span>/</span>

                <span className="text-[#a58b60]">
                  The Hearth
                </span>

              </div>

              {/* Eyebrow */}
              <div className="flex items-center gap-4 text-[9px] uppercase tracking-[0.3em] text-[#a58b60]">
                <span className="h-px w-10 bg-[#a58b60]" />
                AN ENCOUNTER WITH THE KEEPER
              </div>

              {/* Heading */}
              <h1 className="mt-9 serif text-[clamp(3.2rem,5.5vw,5.5rem)] font-normal leading-[0.98] tracking-[-0.045em] text-[#292820]">
                {title}
              </h1>

              {/* Decorative divider */}
              <div className="my-11 flex items-center gap-5">
                <span className="h-px w-14 bg-[#a58b60]" />
                <span className="serif text-xl text-[#a58b60]">✳</span>
                <span className="h-px flex-1 bg-[#b8aa94]/50" />
              </div>

              {/* Opening manuscript */}
              <div className="space-y-7">

                {lines.slice(0, 2).map((line, index) => (
                  <p
                    key={index}
                    className="text-[15px] font-light leading-[2.1] text-[#70695d] sm:text-base"
                  >
                    {line}
                  </p>
                ))}

              </div>

              {/* Continue indicator */}
              {lines.length > 2 && (
                <div className="my-14 flex items-center gap-4">
                  <span className="h-px w-9 bg-[#c5b69e]" />
                  <span className="text-[8px] uppercase tracking-[0.25em] text-[#a58b60]">
                    Continue the encounter
                  </span>
                  <span className="h-px flex-1 bg-[#d9d0c1]" />
                </div>
              )}

              {/* Complete manuscript */}
              <article className="space-y-8 sm:space-y-10">

                {lines.slice(2).map((line, index) => (
                  <p
                    key={index}
                    className="text-[15px] font-light leading-[2.15] text-[#625c51] sm:text-base sm:leading-[2.2]"
                  >
                    {line}
                  </p>
                ))}

              </article>

              {/* Closing statement */}
              <div className="mt-16 flex items-center gap-5">
                <span className="h-px w-12 bg-[#a58b60]" />
                <span className="serif text-lg italic text-[#a58b60]">
                  I can meet her without leaving myself.
                </span>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* RETURN TO HOUSE */}
      <section className="relative bg-[#25251f] px-6 py-14 text-[#eee7d9] sm:px-10 sm:py-20">

        <div className="mx-auto flex max-w-[1450px] flex-col justify-between gap-8 sm:flex-row sm:items-center">

          <div>
            <span className="text-[8px] uppercase tracking-[0.25em] text-[#b59b70]">
              THE HOUSE OF LEGACY ALCHEMY™
            </span>

            <p className="mt-3 serif text-2xl italic text-[#c3a777]">
              I can meet her without leaving myself.
            </p>
          </div>

          <Link
            href="/"
            className="group inline-flex items-center gap-5 text-[9px] uppercase tracking-[0.2em] text-[#e4d9c7] transition-colors duration-300 hover:text-[#c5a777]"
          >
            Return to the House

            <span className="text-lg transition-transform duration-300 group-hover:-translate-x-2">
              ←
            </span>
          </Link>

        </div>
      </section>

    </main>
  );
}
