
import Image from "next/image";
import Link from "next/link";
import copy from "@/lib/copy.json";

const c = copy as Record<string, string[]>;

function lines(key: string) {
  return c[key] || [];
}

const doorways = [
  {
    number: "01",
    title: "The Pilgrimage",
    sub: "A journey inward, through stories, rituals and becoming.",
    img: "/images/pilgrimage.png",
    href: "/pilgrimage",
    action: "Begin the journey",
    category: "THE JOURNEY",
  },
  {
    number: "02",
    title: "The Book of Remembrance",
    sub: "An archive of lives, wisdom and those who came before.",
    img: "/images/book.png",
    href: "/book",
    action: "Turn the pages",
    category: "THE ARCHIVE",
  },
  {
    number: "03",
    title: "The Hearth",
    sub: "Where warmth gathers, stories linger and belonging begins.",
    img: "/images/keeper.png",
    href: "/hearth",
    action: "Gather by the fire",
    category: "THE KEEPERS",
  },
];

const imageTransition =
  "transition-transform duration-[1500ms] ease-out group-hover:scale-[1.06]";

export default function Home() {
  return (
    <main className="overflow-hidden bg-[#eae3d5] text-[#292820] selection:bg-[#aa9168] selection:text-white">

      {/* =====================================
          HERO — THE THRESHOLD
      ===================================== */}

      <section className="relative grid min-h-[780px] bg-[#25251f] text-[#eee7d9] lg:min-h-[900px] lg:grid-cols-[48%_52%]">

        {/* Editorial content */}
        <div className="relative z-10 flex flex-col justify-center px-7 py-24 sm:px-12 lg:px-[12%] lg:py-32">

          <div className="mb-12 flex items-center gap-4 text-[9px] font-medium tracking-[0.32em] text-[#b59b70]">
            <span className="h-px w-9 bg-[#b59b70]" />
            THE HOUSE OF LEGACY ALCHEMY™
          </div>

          <h1 className="max-w-[700px] font-serif text-[clamp(4rem,7.5vw,8rem)] font-normal leading-[0.88] tracking-[-0.055em] text-[#f0e9dc]">
            {lines("threshold")[0]}
          </h1>

          <div className="mt-10 max-w-[400px] space-y-4 text-[13px] font-light leading-[2.1] text-[#c3bbaa]">
            {lines("threshold").slice(1).map((x, i) => (
              <p key={i}>{x}</p>
            ))}
          </div>

          <a
            href="#house"
            className="group mt-12 inline-flex w-fit items-center gap-12 border-b border-[#a78d65] pb-4 text-[10px] uppercase tracking-[0.22em] text-[#eee7d9] transition-all duration-500 hover:gap-16 hover:text-[#c9aa78]"
          >
            Enter the House
            <span className="text-xl text-[#b59b70] transition-transform duration-500 group-hover:translate-x-2 group-hover:-translate-y-1">
              ↘
            </span>
          </a>

          <div className="mt-24 flex flex-wrap justify-between gap-4 border-t border-white/10 pt-6 text-[8px] tracking-[0.2em] text-[#918a7e]">
            <span>AN INVITATION TO BELONG</span>
            <span>BUILT ON MEMORY · ROOTED IN LEGACY</span>
          </div>
        </div>

        {/* Hero image */}
        <div className="group relative min-h-[550px] overflow-hidden lg:min-h-full">
          <Image
            src="/images/threshold.png"
            alt="The Threshold — arrival and receiving"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 52vw"
            className={`object-cover ${imageTransition}`}
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/5 to-black/10" />

          <div className="absolute bottom-10 left-7 right-7 flex items-center justify-between text-[8px] tracking-[0.2em] text-white sm:left-12 sm:right-12">
            <span className="text-[#d0b58a]">01</span>
            <span>ARRIVAL & RECEIVING</span>
            <span>THE THRESHOLD</span>
          </div>

          <div className="absolute right-5 top-1/2 hidden -translate-y-1/2 rotate-180 text-[8px] tracking-[0.35em] text-white/80 [writing-mode:vertical-rl] lg:block">
            A PLACE TO BEGIN
          </div>
        </div>

        <div className="pointer-events-none absolute bottom-10 left-8 hidden items-center gap-5 text-[8px] tracking-[0.25em] text-white/50 lg:flex">
          SCROLL TO DISCOVER
          <span className="h-px w-12 bg-[#b59b70]" />
        </div>
      </section>

      {/* =====================================
          THE FIRE
      ===================================== */}

      <section
        id="fire"
        className="grid bg-[#eae3d5] lg:min-h-[760px] lg:grid-cols-[54%_46%]"
      >
        <div className="group relative min-h-[480px] overflow-hidden lg:min-h-[760px] order-2 lg:order-1">
          <Image
            src="/images/fire.png"
            alt="The Fire — a warm hearth and room to rest"
            fill
            sizes="(max-width: 1024px) 100vw, 54vw"
            className={`object-cover ${imageTransition}`}
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />

          <div className="absolute bottom-9 left-8 right-8 flex justify-between text-[8px] tracking-[0.23em] text-white sm:left-12 sm:right-12">
            <span>02 / THE ELEMENTS</span>
            <span>THE FIRE</span>
          </div>
        </div>

        <div className="relative flex flex-col justify-center px-8 py-24 sm:px-16 lg:px-[13%] lg:py-32 order-1 lg:order-2">
          <span className="flex items-center gap-3 text-[9px] tracking-[0.25em] text-[#a38a64]">
            <span className="h-px w-8 bg-[#a38a64]" />
            THE FIRE · WARMTH & BELONGING
          </span>

          <span className="absolute right-10 top-12 font-serif text-[100px] leading-none text-[#a58b60]/20 lg:right-14 lg:top-20 lg:text-[130px]">
            02
          </span>

          <h2 className="relative mt-14 font-serif text-6xl font-normal leading-[0.98] tracking-[-0.04em] sm:text-7xl xl:text-[82px]">
            {lines("fire")[1]}
            <br />
            <em className="font-normal text-[#a38a64]">
              {lines("fire")[2]}
            </em>
          </h2>

          <div className="mt-8 max-w-[390px] space-y-4 text-[13px] font-light leading-[2.1] text-[#756e61]">
            {lines("fire").slice(3).map((x, i) => (
              <p key={i}>{x}</p>
            ))}
          </div>

          <a
            href="#well"
            className="group mt-10 inline-flex w-fit items-center gap-12 border-b border-[#a38a64] pb-4 text-[10px] uppercase tracking-[0.2em] transition-all duration-500 hover:gap-16 hover:text-[#a38a64]"
          >
            Discover what lies within
            <span className="text-xl text-[#a38a64] transition-transform duration-300 group-hover:translate-y-1">
              ↓
            </span>
          </a>

          <div className="mt-20 flex justify-between border-t border-[#b7aa94]/40 pt-5 text-[8px] tracking-[0.2em] text-[#9d927e]">
            <span>THE ART OF GATHERING</span>
            <span>02 — 04</span>
          </div>
        </div>
      </section>

      {/* =====================================
          THE WELL
      ===================================== */}

      <section
        id="well"
        className="grid bg-[#e1d8c8] lg:min-h-[760px] lg:grid-cols-[46%_54%]"
      >
        <div className="order-2 relative flex flex-col justify-center px-8 py-24 sm:px-16 lg:order-1 lg:px-[15%] lg:py-32">
          <span className="flex items-center gap-3 text-[9px] tracking-[0.25em] text-[#a38a64]">
            <span className="h-px w-8 bg-[#a38a64]" />
            THE WELL · DEPTH & ABUNDANCE
          </span>

          <span className="absolute right-10 top-12 font-serif text-[100px] leading-none text-[#a58b60]/20 lg:right-14 lg:top-20 lg:text-[130px]">
            03
          </span>

          <h2 className="relative mt-14 font-serif text-6xl font-normal leading-[0.98] tracking-[-0.04em] sm:text-7xl xl:text-[82px]">
            {lines("well")[1]}
            <br />
            <em className="font-normal text-[#a38a64]">
              {lines("well")[2]}
            </em>
          </h2>

          <div className="mt-8 max-w-[390px] space-y-4 text-[13px] font-light leading-[2.1] text-[#756e61]">
            {lines("well").slice(3).map((x, i) => (
              <p key={i}>{x}</p>
            ))}
          </div>

          <a
            href="#house"
            className="group mt-10 inline-flex w-fit items-center gap-12 border-b border-[#a38a64] pb-4 text-[10px] uppercase tracking-[0.2em] transition-all duration-500 hover:gap-16 hover:text-[#a38a64]"
          >
            Discover the House
            <span className="text-xl text-[#a38a64] transition-transform duration-300 group-hover:translate-y-1">
              ↓
            </span>
          </a>

          <div className="mt-20 flex justify-between border-t border-[#b7aa94]/40 pt-5 text-[8px] tracking-[0.2em] text-[#9d927e]">
            <span>THE SOURCE OF ALL THINGS</span>
            <span>03 — 04</span>
          </div>
        </div>

        <div className="group order-2 relative min-h-[480px] overflow-hidden lg:order-1 lg:min-h-[760px]">
          <Image
            src="/images/well.png"
            alt="The Well — water, depth and abundance"
            fill
            sizes="(max-width: 1024px) 100vw, 54vw"
            className={`object-cover ${imageTransition}`}
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />

          <div className="absolute bottom-9 left-8 right-8 flex justify-between text-[8px] tracking-[0.23em] text-white sm:left-12 sm:right-12">
            <span>03 / THE ELEMENTS</span>
            <span>THE WELL</span>
          </div>
        </div>
      </section>

      {/* =====================================
          THE HOUSE OPENS
      ===================================== */}

      <section id="house" className="bg-[#25251f] text-[#eee7d9]">

        {/* Cinematic house image */}
        <div className="order-2 group relative h-[550px] overflow-hidden sm:h-[650px] lg:h-[720px] lg:order-1">
          <Image
            src="/images/house-opens.png"
            alt="The layered architecture of the House"
            fill
            sizes="100vw"
            className={`object-cover ${imageTransition}`}
          />

          <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/20 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />

          <div className="absolute left-[8%] top-1/2 max-w-[800px] -translate-y-1/2">
            <span className="flex items-center gap-4 text-[9px] tracking-[0.3em] text-[#d0b58a]">
              <span className="h-px w-9 bg-[#d0b58a]" />
              THE HOUSE · A WORLD OF ITS OWN
            </span>

            <h2 className="mt-8 font-serif text-6xl font-normal leading-[0.95] tracking-[-0.04em] text-[#f0e8da] sm:text-8xl lg:text-[110px]">
              A House of
              <br />
              Many Stories.
            </h2>
          </div>

          <span className="absolute bottom-9 right-8 text-[8px] tracking-[0.25em] text-white/80 sm:right-12">
            04 / THE HOUSE OPENS
          </span>
        </div>

        {/* Editorial introduction */}
        <div className="mx-auto max-w-[1440px] px-7 py-24 sm:px-12 lg:px-[10%] lg:py-36">
          <div className="mb-16 flex items-center gap-4 text-[9px] tracking-[0.25em] text-[#b59b70]">
            <span className="h-px w-8 bg-[#b59b70]" />
            HOME · THE HOUSE OPENS
          </div>

          <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-24">
            <h2 className="max-w-[620px] font-serif text-6xl font-normal leading-[0.95] tracking-[-0.04em] text-[#eee4d4] sm:text-7xl lg:text-[90px]">
              {lines("house")[0]}
            </h2>

            <div className="max-w-[480px] space-y-5 text-[13px] font-light leading-[2.1] text-[#aaa294]">
              {lines("house").slice(1, 9).map((x, i) => (
                <p key={i}>{x}</p>
              ))}
            </div>
          </div>
        </div>

        {/* =====================================
            THREE DOORWAYS
        ===================================== */}

        <div className="mx-auto max-w-[1700px] px-7 pb-28 sm:px-12 lg:px-[8%] lg:pb-36">

          <div className="mb-14 flex flex-col justify-between gap-8 lg:mb-20 lg:flex-row lg:items-end">
            <div>
              <span className="flex items-center gap-4 text-[9px] tracking-[0.28em] text-[#b59b70]">
                <span className="h-px w-8 bg-[#b59b70]" />
                THREE DOORWAYS · ONE HOUSE
              </span>

              <h2 className="mt-7 font-serif text-6xl font-normal leading-none tracking-[-0.04em] text-[#eee4d4] sm:text-7xl lg:text-[82px]">
                Choose your <em className="text-[#b99b6c]">way in.</em>
              </h2>
            </div>

            <p className="max-w-[250px] text-[9px] leading-7 tracking-[0.2em] text-[#8d8678] lg:text-right">
              EVERY DOOR OPENS TO A DIFFERENT STORY.
            </p>
          </div>

          <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-3 lg:gap-7">
            {doorways.map((d) => (
              <Link
                href={d.href}
                key={d.title}
                className="group block"
              >
                <div className="relative aspect-[0.78] overflow-hidden bg-[#39372f]">
                  <Image
                    src={d.img}
                    alt={d.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className={`object-cover ${imageTransition}`}
                  />

                  <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-transparent to-black/50 transition-opacity duration-500 group-hover:from-black/45" />

                  <span className="absolute left-6 top-6 font-serif text-2xl text-[#f2e9d9]">
                    {d.number}
                  </span>

                  <span className="absolute bottom-7 left-6 text-[8px] tracking-[0.23em] text-white">
                    {d.category}
                  </span>

                  <span className="absolute right-6 top-6 text-xl text-[#e5d4b5] transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1">
                    ↗
                  </span>
                </div>

                <div className="border-b border-white/15 pb-7 pt-7">
                  <h3 className="font-serif text-3xl font-normal leading-tight text-[#eee4d4] transition-colors duration-300 group-hover:text-[#c3a77a] sm:text-4xl">
                    {d.title}
                  </h3>

                  <p className="mt-4 max-w-[350px] text-[12px] font-light leading-7 text-[#aaa294]">
                    {d.sub}
                  </p>

                  <div className="mt-7 flex items-center justify-between text-[9px] uppercase tracking-[0.2em] text-[#c0a77f]">
                    <span className="border-b border-[#a58b60]/50 pb-2 transition-all duration-300 group-hover:border-[#d5bb8f]">
                      {d.action}
                    </span>

                    <span className="text-lg transition-transform duration-300 group-hover:translate-x-2">
                      →
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Closing statement */}
        <div className="border-t border-white/10 px-7 py-10 sm:px-12">
          <div className="mx-auto flex max-w-375 flex-col justify-between gap-5 text-[8px] tracking-[0.22em] text-[#958c7d] sm:flex-row">
            <span>THE HOUSE OF LEGACY ALCHEMY™</span>
            <span>COME AS YOU ARE. LEAVE WITH A STORY.</span>
          </div>
        </div>
      </section>
    </main>
  );
}
