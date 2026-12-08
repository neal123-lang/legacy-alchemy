
"use client";

import Image from "next/image";
import Link from "next/link";
import copy from "@/lib/copy.json";
import { motion, useReducedMotion } from "framer-motion";

const c = copy as Record<string, string[]>;

function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: reduceMotion ? 0 : 1.1,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function SectionImage({
  src,
  alt,
  className = "",
  imageClassName = "",
  priority = false,
}: {
  src: string;
  alt: string;
  className?: string;
  imageClassName?: string;
  priority?: boolean;
}) {
  return (
    <div className={`relative overflow-hidden bg-[#e8e0d4] ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes="(max-width: 768px) 100vw, 90vw"
        className={`object-cover ${imageClassName}`}
      />
    </div>
  );
}

function Manuscript({
  lines,
  title,
  finalLink,
}: {
  lines: string[];
  title: string;
  finalLink?: string;
}) {
  const content = finalLink ? lines.slice(1, -1) : lines.slice(1);

  return (
    <div className="mx-auto max-w-[1200px] px-6 pb-28 pt-16 sm:px-10 sm:pb-36 sm:pt-24 lg:pt-28">
      <Reveal>
        <div className="mb-10 flex items-center gap-5">
          <span className="h-px w-10 bg-[#c6b48a]" />
          <span className="serif text-[20px] italic uppercase text-[#99815c]">
            {title}
          </span>
          <span className="h-px w-10 bg-[#c6b48a]" />
        </div>
      </Reveal>

      <div className="space-y-8 text-[16px] leading-[1.85] text-[#625b52] sm:text-[16px] sm:leading-[1.85]">
        {content.map((line, index) => (
          <Reveal key={`${index}-${line.slice(0, 12)}`} delay={0.02}>
            <p className="whitespace-pre-line">{line}</p>
          </Reveal>
        ))}
      </div>

      {finalLink && (
        <Reveal>
          <div className="mt-16 border-t border-[#c6b48a]/60 pt-12 text-center">
            <Link
              href={finalLink}
              className="group inline-flex flex-col items-center gap-5"
            >
              <span className="serif text-4xl italic text-[#40352b] transition-colors duration-500 group-hover:text-[#9b8059] sm:text-5xl">
                {lines[lines.length - 1]}
              </span>

              <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[#c6b48a] text-lg text-[#9b8059] transition-all duration-500 group-hover:translate-y-1 group-hover:bg-[#c6b48a] group-hover:text-white">
                ↓
              </span>
            </Link>
          </div>
        </Reveal>
      )}
    </div>
  );
}

function ExperienceSection({
  id,
  image,
  alt,
  title,
  lines,
  imageClassName,
  priority = false,
  finalLink,
  imageWrapperClassName = "",
}: {
  id: string;
  image: string;
  alt: string;
  title: string;
  lines: string[];
  imageClassName?: string;
  priority?: boolean;
  finalLink?: string;
  imageWrapperClassName?: string;
}) {
  return (
    <section id={id} className="scroll-mt-20 bg-[#f6f4f1]">
      <Reveal className="px-5 pt-8 sm:px-10 sm:pt-12 lg:px-16 lg:pt-16">
        <SectionImage
          src={image}
          alt={alt}
          priority={priority}
          className={`mx-auto w-full max-w-[1200px] ${imageWrapperClassName}`}
          imageClassName={imageClassName}
        />
      </Reveal>

      <Manuscript
        title={title}
        lines={lines}
        finalLink={finalLink}
      />
    </section>
  );
}

export default function Home() {
  
const threshold = c.threshold ?? [];
const fire = c.fire ?? [];
const well = c.well ?? [];
const house = c.house ?? [];

const pilgrimage = c.pilgrimage ?? [];
const book = c.book ?? [];
const hearth = c.keeper ?? [];
const beginHere = c.begin ?? [];


  return (
    <main className="overflow-hidden bg-[#f6f4f1] text-[#2e2e2e]">

      {/* 01 — THE THRESHOLD */}

      <ExperienceSection
        id="threshold"
        title="The Threshold"
        image="/images/threshold.png"
        alt="The welcoming, open threshold of the House"
        lines={threshold}
        priority
        finalLink="#fire"
        imageWrapperClassName="h-[52vh] min-h-[380px] max-h-[720px] sm:h-[66vh]"
        imageClassName="object-[center_45%]"
      />

      {/* 02 — THE FIRE */}

      <ExperienceSection
        id="fire"
        title="The Fire"
        image="/images/fire.png"
        alt="The real fire and surrounding seating within the House"
        lines={fire}
        imageWrapperClassName="h-[48vh] min-h-[360px] max-h-[680px] sm:h-[60vh]"
        imageClassName="object-[center_55%]"
      />

      {/* 03 — THE WELL */}

      <ExperienceSection
        id="well"
        title="The Well"
        image="/images/well.png"
        alt="Expansive water and natural light"
        lines={well}
        imageWrapperClassName="h-[42vh] min-h-[340px] max-h-[600px] sm:h-[55vh]"
        imageClassName="object-[center_50%]"
      />

      
{/* 04 — THE HOUSE OPENS */}

<section
  id="house-opens"
  className="scroll-mt-20 bg-[#F6F4F1]"
>
  <Reveal className="px-5 pt-8 sm:px-10 sm:pt-12 lg:px-16 lg:pt-16">
    <SectionImage
      src="/images/house-opens.png"
      alt="The architecture and passages of the House"
      className="mx-auto h-[52vh] min-h-[390px] max-h-[720px] w-full max-w-[1200px] sm:h-[65vh]"
      imageClassName="object-[center_45%]"
    />
  </Reveal>

  <div className="mx-auto max-w-[1200px] px-6 pb-28 pt-20 sm:px-10 sm:pb-36 sm:pt-28">

    {/* Approved introduction */}

    <Reveal className="max-w-[680px]">

      <span className="text-[10px] uppercase tracking-[0.32em] text-[#99815c]">
        The House Opens
      </span>

      <h2 className="serif mt-7 text-5xl font-normal leading-[1.08] tracking-[-0.04em] text-[#30271f] sm:text-7xl">
        The House Opens
      </h2>

      <div className="my-12 h-px w-14 bg-[#c6b48a]" />

      <div className="space-y-7 text-[16px] leading-[1.8] text-[#625b52]">
        <p>You are here.</p>

        <p>
          You have rested beside the Fire
          <br className="hidden sm:block" />
          and drunk from the Well.
        </p>

        <p>Stay here for as long as you wish.</p>

        <p>
          And when a quiet stirring draws you onward...
        </p>

        <p>the House is open.</p>

        <p>Each doorway is here.</p>

        <p>Enter where recognition quietly leads.</p>
      </div>

    </Reveal>

    {/* THE THREE DEEPER DOORWAYS */}

<section className="relative mt-24 sm:mt-20">

  {/* Section introduction */}
  <Reveal className="mx-auto mb-16 max-w-2xl text-center sm:mb-20">
    <span className="text-[9px] uppercase tracking-[0.38em] text-[#9c825c]">
      Beyond the Threshold
    </span>

    <h2 className="mt-6 serif text-4xl font-normal leading-[1.08] tracking-[-0.04em] text-[#30271f] sm:text-6xl">
      Three doorways.
      <br />
      <span className="italic">One House.</span>
    </h2>

    <div className="mx-auto mt-9 flex items-center justify-center gap-4">
      <span className="h-px w-12 bg-[#b49a72]" />
      <span className="serif text-lg text-[#a58b60]">✳</span>
      <span className="h-px w-12 bg-[#b49a72]" />
    </div>
  </Reveal>

  {/* Doorway cards */}
  <div className="grid grid-cols-1 gap-5 md:grid-cols-3 lg:gap-7">

   
{/* 01 — THE PILGRIMAGE */}
<Doorway
  number="01"
  title="The Pilgrimage"
  description="Walk with me."
  alt="A winding countryside path through the landscape"
  href="/pilgrimage"
  image="/images/pilgrimage.png"
/>

{/* 02 — THE BOOK OF REMEMBRANCE */}
<Doorway
  number="02"
  title="The Book of Remembrance"
  description="A Pilgrimage Through Remembered Lives"
  alt="An open book resting in a quiet, sunlit room"
  href="/book"
  image="/images/book.png"
/>

{/* 03 — THE HEARTH */}
<Doorway
  number="03"
  title="The Hearth"
  description="Meet the woman who tends the Hearth. Welcome."
  alt="The Keeper of the Fire seated in a warm interior"
  href="/hearth"
  image="/images/keeper.png"
/>

    

  </div>

</section>

  </div>
</section>




  



    </main>
  );
}



function Doorway({
  number,
  title,
  image,
  description,
  alt,
  href,
}: {
  number: string;
  title: string;
  image: string;
  description : string;
  alt: string;
  href: string;
}) {
  return (
    <Reveal>
      <Link
        href={href}
        className="group relative flex h-full flex-col border-b border-[#b9a783]/50 p-5 transition-colors duration-700 hover:bg-[#eee9e1] md:border-b-0 md:border-r md:last:border-r-0 sm:p-7 lg:p-9"
      >
        {/* Image */}
        <div className="relative aspect-[1.45/1] w-full overflow-hidden bg-[#e8e0d4]">
          <Image
            src={image}
            alt={alt}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.045]"
          />

          <div className="absolute inset-0 bg-[#30271f]/[0.04] transition-colors duration-700 group-hover:bg-transparent" />

          <span className="absolute left-4 top-4 text-[9px] tracking-[0.25em] text-white drop-shadow-md">
            {number}
          </span>
        </div>

        {/* Title and navigation */}
        <div className="flex flex-1 items-center justify-between gap-4 py-7 sm:py-9">
          <h3 className="serif max-w-[280px] text-2xl font-normal leading-tight tracking-[-0.025em] text-[#30271f] transition-colors duration-500 group-hover:text-[#987c53] sm:text-3xl lg:text-[32px]">
            {title}
          </h3>

          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#b9a783]/70 text-lg text-[#8d7757] transition-all duration-700 group-hover:translate-x-1 group-hover:border-[#8d7757] group-hover:bg-[#8d7757] group-hover:text-white">
            →
          </span>
        </div>

        <div className="h-px w-full origin-left scale-x-0 bg-[#a58b60] transition-transform duration-700 group-hover:scale-x-100" />
      </Link>
    </Reveal>
  );
}


