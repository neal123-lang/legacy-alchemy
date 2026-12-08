
import copy from "@/lib/copy.json";
import Link from "next/link";
import { RoomPage } from "@/components/RoomPage";
import { SovereignForm } from "@/components/BookingForms";

const c = copy as Record<string, string[]>;

export default function Page() {
  return (
    <main className="overflow-hidden bg-[#eae3d5] text-[#292820]">

      {/* INTRODUCTION */}
      <RoomPage
        title={c.sovereign[0]}
        lines={c.sovereign.slice(1)}
      />

      {/* PRIVATE EXPERIENCE */}
      <section className="relative overflow-hidden bg-[#25251f] px-6 py-24 text-[#eee7d9] sm:px-10 sm:py-32 lg:px-16">

        {/* Decorative details */}
        <div className="pointer-events-none absolute -right-32 -top-32 h-[420px] w-[420px] rounded-full border border-[#b59b70]/10" />
        <div className="pointer-events-none absolute -right-20 -top-20 h-[300px] w-[300px] rounded-full border border-[#b59b70]/10" />

        <div className="relative mx-auto max-w-[1200px]">

          <div className="grid gap-16 lg:grid-cols-[1fr_0.8fr] lg:items-center lg:gap-24">

            {/* LEFT — EDITORIAL CONTENT */}
            <div>

              <div className="mb-8 flex items-center gap-4 text-[9px] uppercase tracking-[0.3em] text-[#b99b6c]">
                <span className="h-px w-10 bg-[#b99b6c]" />
                A PRIVATE ENCOUNTER
              </div>

              <h2 className="max-w-[650px] serif text-5xl font-normal leading-[1.04] tracking-[-0.04em] sm:text-6xl lg:text-[76px]">
                The Sovereign Seat
                <br />
                <em className="text-[#b99b6c]">
                  Attunement™
                </em>
              </h2>

              <p className="mt-8 max-w-[480px] text-sm font-light leading-[2] text-[#c1b9aa] sm:text-base">
                A single, profound encounter. A dedicated space to pause,
                listen and return to what is yours to choose.
              </p>

              <div className="mt-12 flex items-center gap-5">
                <span className="h-px w-12 bg-[#b99b6c]" />
                <span className="serif text-lg italic text-[#b99b6c]">
                  If this remains your yes.
                </span>
              </div>

            </div>

            {/* RIGHT — EXPERIENCE DETAILS */}
            <div className="border border-[#b59b70]/40 bg-[#ffffff]/[0.025] p-7 sm:p-10 lg:p-12">

              <div className="flex items-center justify-between border-b border-[#b59b70]/30 pb-7">
                <span className="text-[9px] uppercase tracking-[0.25em] text-[#b99b6c]">
                  YOUR EXPERIENCE
                </span>
                <span className="serif text-sm italic text-[#a9a091]">
                  By invitation
                </span>
              </div>

              <div className="py-9">
                <span className="block text-[9px] uppercase tracking-[0.22em] text-[#a9a091]">
                  DURATION
                </span>

                <p className="mt-3 serif text-3xl text-[#eee7d9] sm:text-4xl">
                  75–90 minutes
                </p>
              </div>

              <div className="border-t border-[#b59b70]/30 py-9">
                <span className="block text-[9px] uppercase tracking-[0.22em] text-[#a9a091]">
                  INVESTMENT
                </span>

                <div className="mt-3 flex items-end gap-3">
                  <span className="serif text-5xl text-[#c4a675] sm:text-6xl">
                    $444
                  </span>
                  <span className="mb-2 text-[9px] uppercase tracking-[0.2em] text-[#a9a091]">
                    The Attunement
                  </span>
                </div>
              </div>

              <div className="border-t border-[#b59b70]/30 pt-8">
                <p className="serif text-lg italic leading-relaxed text-[#c9c0b1]">
                  If this remains your yes, you are welcome to continue.
                </p>

                <Link
                  href="#sovereign-booking"
                  className="group mt-8 flex w-full items-center justify-between border border-[#b99b6c] px-6 py-5 text-[9px] uppercase tracking-[0.2em] text-[#eee7d9] transition-all duration-500 hover:bg-[#b99b6c] hover:text-[#25251f]"
                >
                  <span>Complete My Booking</span>
                  <span className="text-lg transition-transform duration-300 group-hover:translate-x-2">
                    →
                  </span>
                </Link>
              </div>

            </div>

          </div>

          {/* BOTTOM SIGNATURE */}
          <div className="mt-20 flex flex-col justify-between gap-5 border-t border-white/15 pt-7 sm:flex-row sm:items-center">
            <span className="text-[8px] uppercase tracking-[0.25em] text-[#928a7b]">
              THE HOUSE OF LEGACY ALCHEMY™
            </span>

            <span className="serif text-lg italic text-[#b99b6c]">
              Take Your Seat.
            </span>
          </div>

        </div>
      </section>

      {/* BOOKING FORM */}
      <section
        id="sovereign-booking"
        className="scroll-mt-24 bg-[#f3eee5] px-5 py-24 sm:px-10 sm:py-32 lg:px-16"
      >

        <div className="mx-auto max-w-[1100px]">

          <div className="mx-auto mb-16 max-w-[650px] text-center">

            <div className="mb-7 flex items-center justify-center gap-4 text-[9px] uppercase tracking-[0.28em] text-[#a58b60]">
              <span className="h-px w-9 bg-[#a58b60]" />
              YOUR NEXT STEP
              <span className="h-px w-9 bg-[#a58b60]" />
            </div>

            <h2 className="serif text-5xl font-normal leading-[1.05] tracking-[-0.04em] sm:text-6xl lg:text-7xl">
              Your Seat
              <br />
              <em className="text-[#a58b60]">Awaits.</em>
            </h2>

            <p className="mx-auto mt-7 max-w-[470px] text-sm font-light leading-[2] text-[#70695d] sm:text-base">
              When you are ready, take the next step. Complete the details
              below to continue with your Sovereign Seat Attunement™.
            </p>

            <div className="mx-auto mt-9 h-px w-16 bg-[#b59b70]" />

          </div>

          {/* Existing booking form */}
          <div className="mx-auto max-w-[850px]">
            <SovereignForm />
          </div>

          <div className="mt-16 text-center">
            <p className="text-xl italic text-[#9b815b]">
              Your choice. Your timing. Your seat.
            </p>

            <Link
              href="/"
              className="mt-7 inline-flex items-center gap-3 text-[9px] uppercase tracking-[0.2em] text-[#817765] transition-colors hover:text-[#a58b60]"
            >
              <span>←</span>
              Return to the House
            </Link>
          </div>

        </div>
      </section>

    </main>
  );
}
