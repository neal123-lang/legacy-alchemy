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
  "transition-transform duration-[1800ms] ease-out group-hover:scale-[1.045]";

const eyebrow =
  "flex items-center gap-3 text-[9px] font-medium tracking-[0.28em] text-[#a58b60]";

const bodyCopy =
  "space-y-4 text-[13px] font-light leading-[2.1] tracking-[0.015em] text-[#756e61]";

const sectionHeading =
  "relative mt-14 serif text-6xl font-normal leading-[0.94] tracking-[-0.035em] sm:text-7xl xl:text-[88px]";

export default function Home() {
  const threshold = lines("threshold");
  const fire = lines("fire");
  const well = lines("well");
  const house = lines("house");

  return (
    <main className="overflow-hidden bg-[#eae3d5] text-[#292820] selection:bg-[#a58b60] selection:text-white">
      {/* =====================================
    HERO — THE HOUSE OF LEGACY ALCHEMY
===================================== */}

      <section className="relative flex min-h-[100svh] w-full items-center overflow-hidden bg-[#25211d] text-[#f3ecdf]">
        {/* Full-screen background image */}

        <div className="absolute inset-0">
          <Image
            src="/images/hero.jpeg"
            alt="The House of Legacy Alchemy"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>

        {/* Cinematic overlays */}

        <div className="absolute inset-0 bg-black/10" />

        <div className="absolute inset-0 bg-gradient-to-r from-[#211b17]/50 via-[#211b17]/35 to-[#211b17]/5" />

        <div className="absolute inset-0 bg-gradient-to-t from-[#211b17]/15 via-transparent to-[#211b17]/10" />

        {/* Hero content */}

        <div className="relative z-10 mx-auto flex w-full max-w-[1800px] flex-col justify-center px-7 pb-28 pt-36 sm:px-12 lg:px-[6.5%] lg:pb-32 lg:pt-40">
          {/* Brand eyebrow */}

          <div className="mb-8 flex items-center gap-3 text-[9px] font-medium tracking-[0.35em] text-[#d0b58a] sm:text-[10px]">
            <span className="h-px w-9 bg-[#c1a477]" />
            WELCOME TO
          </div>

          {/* Main heading */}

          <h1 className="max-w-[900px] serif text-[clamp(4.5rem,9.5vw,10.5rem)] font-normal leading-[0.79] tracking-[-0.055em] text-[#f4ede1]">
            <span className="block">The House of</span>

            <span className="mt-3 block italic">Legacy</span>

            <span className="mt-1 block italic">
              Alchemy
              <sup className="ml-2 align-super text-[0.38em] not-italic tracking-normal">
                ™
              </sup>
            </span>
          </h1>

          {/* Subtitle */}

          <h2 className="mt-10 max-w-[850px] serif text-3xl font-normal italic leading-tight text-[#e6d8c3] sm:text-4xl lg:text-[48px]">
            A Journey Inward and Forward
          </h2>

          {/* Introductory copy */}

          <div className="mt-7 max-w-[610px] space-y-3 text-[15px] font-normal leading-[1.65] text-[#eee4d7] sm:text-[17px]">
            <p>
              A place for women who have lived much, given much, and are now
              ready to create what comes next—with wisdom, depth, and intention.
            </p>
          </div>

          {/* CTA */}

          <a
            href="#house"
            className="group mt-16 inline-flex w-fit items-center gap-12 border border-[#d4c2a8]/75 px-7 py-5 text-[10px] font-medium uppercase tracking-[0.2em] text-[#f4ede1] transition-all duration-500 hover:border-[#d4b987] hover:bg-[#d4b987]/10"
          >
            <span>Enter the House</span>

            <span className="text-lg transition-transform duration-500 group-hover:translate-x-2">
              →
            </span>
          </a>
        </div>

        {/* Scroll indicator */}

        <a
          href="#fire"
          className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-[9px] font-medium tracking-[0.22em] text-white/80 transition-colors hover:text-[#d0b58a]"
        >
          <span>SCROLL TO EXPLORE</span>

          <span className="animate-bounce text-sm">↓</span>
        </a>
      </section>

      {/* =====================================
    02 — EXPLORE THE ROOMS
===================================== */}

      <section
        id="rooms"
        className="bg-[#f4efe6] px-6 py-24 text-[#30251e] sm:px-10 sm:py-28 lg:px-[5.5%] lg:py-32"
      >
        {/* Section heading */}

        <div className="mx-auto mb-16 max-w-3xl text-center sm:mb-20">
          <span className="text-[9px] font-medium tracking-[0.32em] text-[#a58b60] sm:text-[10px]">
            THE HOUSE OPENS
          </span>

          <h2 className="mt-7 serif text-5xl font-normal italic leading-[1.05] tracking-[-0.035em] sm:text-6xl lg:text-[82px]">
            Explore the Rooms
          </h2>

          <p className="mt-6 text-xl italic text-[#96795b] sm:text-[16px]">
            Each one an invitation to go a little deeper.
          </p>
        </div>

        {/* Four room cards */}

        <div className="mx-auto grid max-w-[1700px] grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-6 xl:gap-x-7">
          {[
            {
              number: "I",
              title: "The Threshold",
              subtitle: "Arrival & Receiving",
              image: "/images/threshold.png",
              href: "/threshold",
              alt: "The Threshold — a sunlit architectural entrance",
            },
            {
              number: "II",
              title: "Beside the Fire",
              subtitle: "Encounter & Recognition",
              image: "/images/fire.png",
              href: "/fire",
              alt: "A warm fireplace in an elegant interior",
            },
            {
              number: "III",
              title: "The Well",
              subtitle: "Depth & Philosophical Ground",
              image: "/images/well.png",
              href: "/the-well",
              alt: "Water flowing from a beautiful stone fountain",
            },
            {
              number: "IV",
              title: "The House Opens",
              subtitle: "The journey forward",
              image: "/images/house-opens.png",
              href: "/the-house-opens",
              alt: "An elegant architectural interior with open archways",
            },
          ].map((room) => (
            <Link
              key={room.number}
              href={room.href}
              className="group block text-center"
            >
              {/* Arched image frame */}

              <div className="relative aspect-[0.78] overflow-hidden p-[6px] transition-colors duration-500 group-hover:border-[#a58b60]">
                <div className="relative h-full w-full overflow-hidden rounded-t-full">
                  <Image
                    src={room.image}
                    alt={room.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-[1500ms] ease-out group-hover:scale-[1.06]"
                  />

                  <div className="absolute inset-0 bg-[#30251e]/0 transition-colors duration-700 group-hover:bg-[#30251e]/10" />
                </div>
              </div>

              {/* Room information */}

              <div className="pt-7">
                <span className="serif text-lg text-[#b08c59]">
                  {room.number}
                </span>

                <h3 className="mt-2 serif text-[26px] font-normal leading-tight tracking-[0.005em] text-[#30251e] transition-colors duration-300 group-hover:text-[#a17f53] sm:text-[28px]">
                  {room.title}
                </h3>

                <p className="mt-3 text-[16px] italic text-[#947454]">
                  {room.subtitle}
                </p>

                <span className="mt-5 inline-block h-px w-0 bg-[#a58b60] transition-all duration-500 group-hover:w-12" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      
{/* =====================================
    03 — THE PHILOSOPHY
===================================== */}

<section
  id="philosophy"
  className="relative flex min-h-[620px] items-center justify-center overflow-hidden bg-[#2c2019] px-6 py-32 text-[#f2e8d9] sm:min-h-[680px] sm:px-12 lg:min-h-[700px] lg:py-40"
>
  <div className="mx-auto w-full max-w-[1200px] text-center">

    {/* Main statement */}

    <h2 className="mx-auto max-w-[1120px] serif text-[clamp(2.5rem,5.1vw,4.8rem)] font-normal italic leading-[1.12] tracking-[-0.025em] text-[#f2e8d9]">

      <span className="block">
        There comes a time when the life you've built
      </span>

      <span className="block">
        begins asking for something more.
      </span>

    </h2>

    {/* Decorative divider */}

    <div className="mx-auto mt-12 h-px w-28 bg-[#b59b70]" />

    {/* Supporting statement */}

    <p className="mt-10 text-lg font-normal italic leading-relaxed text-[#c9ad88] sm:text-xl lg:text-[16px]">
      A space for reflection, choice, and what comes next.
    </p>

  </div>
</section>




     
{/* =====================================
    04 — THE KEEPER OF THE FIRE
===================================== */}

<section
  id="keeper"
  className="bg-[#e9dfd1] px-6 py-20 text-[#30251e] sm:px-10 sm:py-28 lg:px-[5.8%] lg:py-32"
>
  <div className="mx-auto grid max-w-[1600px] items-center gap-12 lg:grid-cols-[1.02fr_1fr] lg:gap-[7.5%]">

    {/* Keeper portrait */}

    <div className="group relative aspect-[1.08] w-full overflow-hidden bg-[#d8cabb] sm:aspect-[1.1] lg:aspect-[1.07]">
      <Image
        src="/images/keeper.png"
        alt="The Keeper of the Fire"
        fill
        priority
        sizes="(max-width: 1024px) 100vw, 48vw"
        className="object-cover object-center transition-transform duration-[1500ms] ease-out group-hover:scale-[1.025]"
      />
    </div>

    {/* Editorial content */}

    <div className="flex flex-col justify-center py-4 lg:py-12">

      <span className="mb-8 text-[9px] font-medium tracking-[0.3em] text-[#987b57] sm:text-[10px]">
        THE KEEPER OF THE FIRE
      </span>

      <h2 className="max-w-[650px] serif text-5xl font-normal italic leading-[0.98] tracking-[-0.035em] text-[#30251e] sm:text-6xl lg:text-[78px]">
        A presence beside
        <br className="hidden sm:block" />
        you
      </h2>

      <p className="mt-9 max-w-[640px] font-light text-xl font-normal leading-[1.65] text-[#382d25] sm:text-[16px]">
        This part of the House introduces Tina and her presence,
        philosophy, and invitation—using her supplied words and
        imagery.
      </p>

      <Link
        href="/hearth"
        className="group mt-8 inline-flex w-fit items-center gap-3 border border-[#a58b60] px-6 py-4 text-[10px] font-medium uppercase tracking-[0.19em] text-[#30251e] transition-all duration-500 hover:bg-[#30251e] hover:text-[#f4ecdf]"
      >
        Meet the Keeper

        <span className="text-base transition-transform duration-300 group-hover:translate-x-1">
          →
        </span>
      </Link>

    </div>
  </div>
</section>


{/* =====================================
    05 — BEGIN HERE / DISCERNMENT & CHOICE
===================================== */}

<section
  id="begin-here"
  className="bg-[#f4efe6] px-6 py-24 text-[#30251e] sm:px-10 sm:py-28 lg:py-32"
>
  <div className="mx-auto flex max-w-[1500px] flex-col items-center text-center">

    {/* Section label */}

    <span className="text-[10px] font-medium tracking-[0.3em] text-[#987b57]">
      BEGIN HERE
    </span>

    {/* Heading */}

    <h2 className="mt-8 serif text-5xl font-normal italic leading-[1.05] tracking-[-0.04em] text-[#30251e] sm:text-6xl lg:text-[84px]">
      Discernment &amp; Choice
    </h2>

    {/* Feature image */}

    <div className="group relative mt-12 aspect-[2.05/1] w-full max-w-[1125px] overflow-hidden bg-[#e5d8c8] sm:mt-14">
      <Image
        src="/images/book.png"
        alt="A quiet moment of reflection in a sunlit home"
        fill
        sizes="(max-width: 768px) 100vw, 1125px"
        className="object-cover object-center transition-transform duration-[1500ms] ease-out group-hover:scale-[1.025]"
      />
    </div>

    {/* Image caption */}

    <p className="mt-6 serif text-xl italic leading-relaxed text-[#947454] sm:mt-7 sm:text-[25px]">
      An invitation to begin with intention.
    </p>

    {/* Return CTA */}

    <Link
      href="/sovereign-seat"
      className="group mt-5 inline-flex items-center gap-3 border border-[#a58b60] px-7 py-4 text-[10px] font-medium uppercase tracking-[0.19em] text-[#30251e] transition-all duration-500 hover:bg-[#30251e] hover:text-[#f4ecdf]"
    >
      Book Your Seat

      <span className="text-base transition-transform duration-300 group-hover:-translate-y-1">
        ↑
      </span>
    </Link>

  </div>
</section>


    </main>
  );
}
