
"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";

const journey = [
  { label: "The Pilgrimage", href: "/pilgrimage" },
  { label: "Legacy Alchemy™", href: "/legacy" },
  { label: "Life from Home", href: "/life-from-home" },
  { label: "Is This Your Season?", href: "/season" },
  { label: "Come... Walk With Me", href: "/come-walk-with-me" },
];

const pathways = [
  {
    number: "01",
    title: "Legacy Alchemy™",
    action: "Begin Here",
    description: "Application pathway",
    href: "/begin-here",
    type: "application",
  },
  {
    number: "02",
    title: "The Sovereign Seat Attunement™",
    action: "Take Your Seat",
    description: "Booking and payment",
    href: "/sovereign-seat",
    type: "booking",
  },
  {
    number: "03",
    title: "House Gatherings",
    action: "Existing clients only",
    description: "No public booking, payment or application",
    href: null,
    type: "private",
  },
];

export default function PilgrimagePathways() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-[#eee8de] px-5 py-24 text-[#30271f] sm:px-10 sm:py-32 lg:px-16">

      {/* Background detail */}
      <div className="pointer-events-none absolute left-1/2 top-0 h-px w-[80%] -translate-x-1/2 bg-gradient-to-r from-transparent via-[#b49a72]/50 to-transparent" />

      <div className="mx-auto max-w-[1440px]">

        {/* Section introduction */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mb-16 max-w-3xl text-center sm:mb-20"
        >
          <span className="text-[9px] uppercase tracking-[0.35em] text-[#99815c] sm:text-[10px]">
            The Pathways
          </span>

          <h2 className="mt-6 serif text-4xl font-normal leading-[1.08] tracking-[-0.035em] sm:text-6xl lg:text-7xl">
            Where the journey
            <br />
            <span className="italic">may lead.</span>
          </h2>

          <p className="mx-auto mt-7 max-w-xl serif text-lg italic leading-relaxed text-[#827568] sm:text-xl">
            Keep the contemplative journey and the practical routes clear.
          </p>

          <div className="mx-auto mt-9 h-px w-16 bg-[#b49a72]" />
        </motion.div>

        {/* Journey navigation */}
        <div className="mb-16 sm:mb-24">
          <div className="mb-6 flex items-center justify-between">
            <span className="text-[9px] uppercase tracking-[0.25em] text-[#99815c]">
              The journey
            </span>
            <span className="serif text-sm italic text-[#99815c]">
              One step at a time
            </span>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5 lg:gap-0">
            {journey.map((item, index) => (
              <motion.div
                key={item.label}
                initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.8,
                  delay: index * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative"
              >
                <Link
                  href={item.href}
                  className="group flex min-h-[86px] items-center justify-between border border-[#b9a782]/60 bg-[#f5f1eb] px-6 py-5 transition-all duration-500 hover:border-[#8d7653] hover:bg-[#e8dfd2] lg:mr-3"
                >
                  <span className="serif text-lg leading-snug text-[#40352b] transition-colors duration-500 group-hover:text-[#94784e]">
                    {item.label}
                  </span>

                  <span className="ml-4 serif text-lg text-[#a58b60] transition-transform duration-500 group-hover:translate-x-1">
                    →
                  </span>
                </Link>

                {index < journey.length - 1 && (
                  <span className="pointer-events-none absolute -right-[5px] top-1/2 z-10 hidden -translate-y-1/2 text-sm text-[#9b8666] lg:block">
                    →
                  </span>
                )}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Branching pathway introduction */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9 }}
          className="mb-10 text-center"
        >
          <span className="text-[9px] uppercase tracking-[0.3em] text-[#99815c]">
            The next step
          </span>

          <p className="mt-4 serif text-xl italic text-[#6e6255] sm:text-2xl">
            When you are ready, there are different ways to continue.
          </p>
        </motion.div>

        {/* Branch connector */}
        <div className="relative mx-auto mb-8 hidden h-12 max-w-[900px] lg:block">
          <div className="absolute left-1/2 top-0 h-5 w-px -translate-x-1/2 bg-[#aa9879]" />
          <div className="absolute left-[16.66%] right-[16.66%] top-5 h-px bg-[#aa9879]" />
          <div className="absolute left-[16.66%] top-5 h-7 w-px bg-[#aa9879]" />
          <div className="absolute left-1/2 top-5 h-7 w-px bg-[#aa9879]" />
          <div className="absolute right-[16.66%] top-5 h-7 w-px bg-[#aa9879]" />
        </div>

        {/* Three pathway cards */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3 lg:gap-5">
          {pathways.map((pathway, index) => {
            const cardContent = (
              <>
                <div className="flex items-center justify-between">
                  <span className="serif text-lg italic text-[#aa9169]">
                    {pathway.number}
                  </span>

                  {pathway.type === "private" && (
                    <span className="border border-[#b9a782]/70 px-3 py-1 text-[8px] uppercase tracking-[0.18em] text-[#8b7759]">
                      Private
                    </span>
                  )}
                </div>

                <div className="mt-12">
                  <h3 className="max-w-[300px] serif text-3xl font-normal leading-[1.12] text-[#30271f] sm:text-4xl">
                    {pathway.title}
                  </h3>

                  <p className="mt-6 serif text-xl italic text-[#625648]">
                    {pathway.action}
                  </p>

                  <p className="mt-3 max-w-[270px] text-sm leading-relaxed text-[#827568]">
                    {pathway.description}
                  </p>
                </div>

                <div className="mt-12 flex items-center justify-between border-t border-[#b9a782]/50 pt-5">
                  <span className="text-[9px] uppercase tracking-[0.2em] text-[#8c795c]">
                    {pathway.type === "private"
                      ? "For existing clients"
                      : "Continue"}
                  </span>

                  {pathway.type !== "private" && (
                    <span className="serif text-xl text-[#a58b60] transition-transform duration-500 group-hover:translate-x-2">
                      →
                    </span>
                  )}
                </div>
              </>
            );

            return (
              <motion.div
                key={pathway.number}
                initial={reduceMotion ? false : { opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.9,
                  delay: index * 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="h-full"
              >
                {pathway.href ? (
                  <Link
                    href={pathway.href}
                    className="group flex h-full min-h-[330px] flex-col border border-[#b9a782]/70 bg-[#f5f1eb] p-7 transition-all duration-700 hover:-translate-y-1 hover:border-[#947c57] hover:bg-[#e8dfd2] sm:p-9"
                  >
                    {cardContent}
                  </Link>
                ) : (
                  <div className="flex h-full min-h-[330px] flex-col border border-[#b9a782]/70 bg-[#e9e2d8] p-7 sm:p-9">
                    {cardContent}
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Closing note */}
        <motion.p
          initial={reduceMotion ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2 }}
          className="mx-auto mt-12 max-w-2xl text-center serif text-base italic leading-relaxed text-[#827568] sm:mt-16 sm:text-lg"
        >
          Each path has its own purpose. Choose only when recognition leads you there.
        </motion.p>
      </div>
    </section>
  );
}
