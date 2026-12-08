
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
  lines,
  image,
  alt,
  links = [],
}: RoomPageProps) {
  return (
    <main className="min-h-screen bg-[#f6f4ef] text-[#292820]">

      {/* PILGRIMAGE OPENING */}
      <section className="px-5 pb-24 pt-8 sm:px-10 sm:pt-12 lg:px-16 lg:pb-32">

        <div className="mx-auto max-w-[1200px]">

          {/* Opening image */}
          {image && (
            <div className="mx-auto w-full max-w-full">
              <div className="relative aspect-[6/5] w-full overflow-hidden bg-[#e4ddcf]">
                <Image
                  src={image}
                  alt={alt || title}
                  fill
                  priority
                  sizes="(max-width: 640px) 100vw, 560px"
                  className="object-cover object-center"
                />
              </div>
            </div>
          )}

          {/* Title and opening copy */}
          <div className=" mt-8 max-w-[760px]">

            <h1 className="serif text-[2.5rem] font-normal leading-[1.05] tracking-[-0.035em] text-[#292820] sm:text-5xl">
              {title}
            </h1>

            <div className="mt-5 max-w-[620px] space-y-3">
              {lines.map((line, index) => (
                <p
                  key={index}
                  className="text-[16px] font-normal leading-[1.8] text-[#5f594f] sm:text-base"
                >
                  {line}
                </p>
              ))}
            </div>

          </div>

          {/* Subtle scroll indicator */}
          <div className="mx-auto mt-16 flex justify-center sm:mt-20">
            <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#b9aa91]/60 text-[#8d795c]">
              <span className="animate-bounce text-xl">↓</span>
            </div>
          </div>

        </div>
      </section>

      {/* FULL MANUSCRIPT CONTINUES NATURALLY */}
      {/* Add the remaining approved manuscript content below the opening. */}

      {/* CONTINUE THE JOURNEY */}
      {/* {links.length > 0 && (
        <section className="border-t border-[#c9bea9]/60 bg-[#eeeae1] px-5 py-16 sm:px-10 sm:py-20 lg:px-16">

          <div className="mx-auto max-w-[1100px]">

            <div className="grid grid-cols-1 divide-y divide-[#c9bea9]/70 sm:grid-cols-2 sm:divide-y-0 sm:gap-x-12">

              {links.map((link, index) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="group flex items-center justify-between gap-5 py-6 sm:border-b sm:border-[#c9bea9]/70 sm:px-3"
                >
                  <div className="flex items-center gap-5">
                    <span className="serif text-sm text-[#a58b60]">
                      0{index + 1}
                    </span>

                    <span className="serif text-xl text-[#39372f] transition-colors duration-300 group-hover:text-[#9b8057] sm:text-2xl">
                      {link.label}
                    </span>
                  </div>

                  <span className="text-lg text-[#9b8057] transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </Link>
              ))}

            </div>

            <div className="mt-14 border-t border-[#c9bea9]/70 pt-7">
              <Link
                href="/"
                className="inline-flex items-center gap-3 text-[9px] uppercase tracking-[0.2em] text-[#746c5e] transition-colors hover:text-[#a58b60]"
              >
                <span>←</span>
                Return to the House
              </Link>
            </div>

          </div>
        </section>
      )} */}

    </main>
  );
}
