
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
    <div className="mx-auto max-w-[660px] px-6 pb-28 pt-16 sm:px-10 sm:pb-36 sm:pt-24 lg:pt-28">
      <Reveal>
        <div className="mb-10 flex items-center justify-center gap-5">
          <span className="h-px w-10 bg-[#c6b48a]" />
          <span className="text-[9px] uppercase tracking-[0.32em] text-[#99815c]">
            {title}
          </span>
          <span className="h-px w-10 bg-[#c6b48a]" />
        </div>
      </Reveal>

      <div className="space-y-8 text-[17px] leading-[1.85] text-[#625b52] sm:text-[19px] sm:leading-[1.85]">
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
          className={`mx-auto w-full max-w-[1440px] ${imageWrapperClassName}`}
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
      className="mx-auto h-[52vh] min-h-[390px] max-h-[720px] w-full max-w-[1440px] sm:h-[65vh]"
      imageClassName="object-[center_45%]"
    />
  </Reveal>

  <div className="mx-auto max-w-[1100px] px-6 pb-28 pt-20 sm:px-10 sm:pb-36 sm:pt-28">

    {/* Approved introduction */}

    <Reveal className="mx-auto max-w-[680px] text-center">

      <span className="text-[10px] uppercase tracking-[0.32em] text-[#99815c]">
        The House Opens
      </span>

      <h2 className="serif mt-7 text-5xl font-normal leading-[1.08] tracking-[-0.04em] text-[#30271f] sm:text-7xl">
        The House Opens
      </h2>

      <div className="mx-auto my-12 h-px w-14 bg-[#c6b48a]" />

      <div className="space-y-7 serif text-xl leading-[1.8] text-[#625b52] sm:text-2xl">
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

    

  </div>
</section>


      {/* 05 — THE PILGRIMAGE */}

      <ExperienceSection
        id="pilgrimage"
        title="The Pilgrimage"
        image="/images/pilgrimage.png"
        alt="A winding path through the open landscape"
        lines={pilgrimage}
        imageWrapperClassName="h-[48vh] min-h-[320px] max-h-[620px] sm:h-[62vh]"
        imageClassName="object-cover object-center"
      />

      {/* 06 — THE BOOK OF REMEMBRANCE */}

      <ExperienceSection
        id="book"
        title="The Book of Remembrance"
        image="/images/book.png"
        alt="An open book resting within the House"
        lines={book}
        imageWrapperClassName="h-[48vh] min-h-[320px] max-h-[620px] sm:h-[62vh]"
        imageClassName="object-cover object-center"
      />

      {/* 07 — THE HEARTH */}

      <ExperienceSection
        id="hearth"
        title="The Keeper of the Fire"
        image="/images/keeper.png"
        alt="The Keeper of the Fire seated in the House"
        lines={hearth}
        imageWrapperClassName="h-[48vh] min-h-[320px] max-h-[620px] sm:h-[62vh]"
        imageClassName="object-cover object-center"
      />

      {/* 08 — BEGIN HERE */}

      <ExperienceSection
        id="begin-here"
        title="Begin Here"
        image="/images/begin-here.png"
        alt="A quiet sunlit table within the House"
        lines={beginHere}
        imageWrapperClassName="h-[48vh] min-h-[320px] max-h-[620px] sm:h-[62vh]"
        imageClassName="object-cover object-center"
      />



    </main>
  );
}

function Doorway({
  number,
  title,
  description,
  action,
  href,
}: {
  number: string;
  title: string;
  description: string;
  action: string;
  href: string;
}) {
  return (
    <Reveal>
      <Link
        href={href}
        className="group flex min-h-[280px] flex-col items-center justify-center border-b border-[#c6b48a]/50 px-7 py-14 text-center transition-colors duration-700 hover:bg-[#eee9e1] md:border-b-0 md:border-r md:last:border-r-0"
      >
        <span className="mb-8 serif text-lg italic text-[#b29a72]">
          {number}
        </span>

        <h3 className="max-w-[260px] serif text-3xl font-normal leading-tight text-[#30271f] sm:text-4xl">
          {title}
        </h3>

        <p className="mt-5 max-w-[240px] serif text-lg italic leading-relaxed text-[#827568]">
          {description}
        </p>

        <span className="mt-9 border-b border-[#b49a72] pb-2 text-[9px] uppercase tracking-[0.2em] text-[#5d5144] transition-all duration-500 group-hover:border-[#30271f] group-hover:tracking-[0.25em]">
          {action} →
        </span>
      </Link>
    </Reveal>
  );
}
