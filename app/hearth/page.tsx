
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

      {/* OPENING ENCOUNTER */}
      <section className="px-5 pb-20 pt-10 sm:px-10 sm:pb-28 sm:pt-16">
        <div className="mx-auto max-w-[1200px]">

          {/* Breadcrumb */}
          <div className="mb-10 flex items-center gap-3 text-[9px] uppercase tracking-[0.2em] text-[#968b78] sm:mb-14">
            <Link href="/" className="transition-colors hover:text-[#a58b60]">
              The House
            </Link>
            <span>/</span>
            <span className="text-[#a58b60]">The Hearth</span>
          </div>

          {/* Portrait image */}
          <div className="mx-auto w-full max-w-full">
            <div className="group relative aspect-[3/4] overflow-hidden bg-[#ded5c7]">
              <Image
                src="/images/keeper.png"
                alt="The Keeper of the Fire, seated in the Hearth"
                fill
                priority
                sizes="(max-width: 640px) 90vw, 420px"
                className="object-cover object-center transition-transform duration-[1800ms] ease-out group-hover:scale-[1.02]"
              />
            </div>
          </div>

          {/* Title and opening copy */}
          <div className=" mt-7 max-w-[560px]">
            <span className="text-[8px] uppercase tracking-[0.26em] text-[#a58b60]">
              THE HEARTH
            </span>

            <h1 className="mt-3 serif text-3xl font-normal leading-tight tracking-tight sm:text-4xl">
              {title}
            </h1>

            <div className="mt-4 space-y-2">
              {lines.slice(0, 2).map((line, index) => (
                <p
                  key={index}
                  className=" text-base leading-relaxed text-[#70695d] sm:text-[16px]"
                >
                  {line}
                </p>
              ))}
            </div>

            {/* Continue indicator */}
            <div className="mt-9 flex justify-center">
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#c9bda9] serif text-lg text-[#8d795c]">
                ↓
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* COMPLETE MANUSCRIPT */}
      <section className="border-t border-[#d9d0c1] bg-[#f1ede5] px-6 py-20 sm:px-10 sm:py-28">
        <div className="mx-auto max-w-[1200px]">
        <article className="max-w-[760px]">

         
          <div className="space-y-8 sm:space-y-10">
            {lines.slice(2).map((line, index) => (
              <p
                key={index}
                className="text-[16px] font-normal leading-[1.9] text-[#625c51] sm:leading-[2]"
              >
                {line}
              </p>
            ))}
          </div>

        </article>
        </div>
      </section>

      {/* RETURN TO HOUSE */}
      <section className="bg-[#25251f] px-6 py-14 text-[#eee7d9] sm:px-10 sm:py-20">
        <div className="mx-auto flex max-w-[1200px] flex-col justify-between gap-8 sm:flex-row sm:items-center">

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
            className="group inline-flex items-center gap-5 text-[9px] uppercase tracking-[0.2em] text-[#e4d9c7] transition-colors hover:text-[#c5a777]"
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
