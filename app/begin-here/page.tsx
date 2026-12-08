
import copy from "@/lib/copy.json";
import Link from "next/link";
import { RoomPage } from "@/components/RoomPage";
import { BeginForm } from "@/components/BeginForm";

const c = copy as Record<string, string[]>;

export default function Page() {
  const beginCopy = c.begin ?? [];

  return (
    <main className="overflow-hidden bg-[#eae3d5] text-[#292820]">

      {/* INTRODUCTION */}
      <RoomPage
        title={beginCopy[0] ?? "Begin Here"}
        eyebrow="A PERSONAL INVITATION"
        lines={beginCopy
          .slice(1)
          .filter((line) => !line.startsWith("["))}
        image="/images/begin-here.png"
        alt="A quiet, sunlit home prepared for a meaningful beginning"
        imageCaption="A SPACE TO BEGIN AGAIN"
        links={[]}
      />

      {/* APPLICATION EXPERIENCE */}
      <section
        id="begin-application"
        className="relative isolate overflow-hidden bg-[#f4f0e8] px-5 py-24 sm:px-10 sm:py-32 lg:px-16 lg:py-40"
      >
        {/* Subtle decorative background */}
        <div className="pointer-events-none absolute -right-40 top-20 -z-10 h-[500px] w-[500px] rounded-full border border-[#b59b70]/15" />
        <div className="pointer-events-none absolute -right-24 top-36 -z-10 h-[350px] w-[350px] rounded-full border border-[#b59b70]/15" />
        <div className="pointer-events-none absolute -left-40 bottom-0 -z-10 h-[420px] w-[420px] rounded-full border border-[#b59b70]/10" />

        <div className="mx-auto max-w-[1200px]">

          {/* Section introduction */}
          <div className="mx-auto mb-16 max-w-[760px] text-center sm:mb-20">

            <div className="mb-8 flex items-center justify-center gap-4">
              <span className="h-px w-10 bg-[#a58b60]" />
              <span className="text-[9px] font-medium uppercase tracking-[0.32em] text-[#9b815b]">
                THE FIRST STEP
              </span>
              <span className="h-px w-10 bg-[#a58b60]" />
            </div>

            <h2 className="serif text-[clamp(3rem,6vw,5.8rem)] font-normal leading-[0.98] tracking-[-0.045em] text-[#292820]">
              Your beginning
              <br />
              <em className="text-[#a58b60]">starts here.</em>
            </h2>

            <p className="mx-auto mt-8 max-w-[540px] text-sm font-light leading-[2] text-[#756d60] sm:text-base">
              Take a moment. There is no need to rush.
              Share what feels meaningful, and allow this first step
              to unfold in its own time.
            </p>

            <div className="mt-10 flex justify-center">
              <span className="serif text-2xl text-[#b59b70]">✳</span>
            </div>
          </div>

          {/* Form frame */}
          <div className="relative mx-auto max-w-[920px]">

            {/* Top frame */}
            <div className="flex items-center justify-between border border-b-0 border-[#c9b997]/70 bg-[#eae3d5]/60 px-6 py-5 sm:px-10">
              <span className="text-[8px] uppercase tracking-[0.24em] text-[#8d806b] sm:text-[9px]">
                THE HOUSE OF LEGACY ALCHEMY™
              </span>

              <span className="serif text-sm italic text-[#a58b60]">
                A personal application
              </span>
            </div>

            {/* Main form surface */}
            <div className="border border-[#c9b997]/70 bg-[#fbf9f4] px-5 py-10 shadow-[0_25px_80px_rgba(65,52,31,0.06)] sm:px-10 sm:py-14 lg:px-16 lg:py-16">

              <div className="mb-10 border-b border-[#d9cfbd] pb-8 sm:mb-12">
                <span className="text-[9px] uppercase tracking-[0.25em] text-[#a58b60]">
                  BEFORE YOU BEGIN
                </span>

                <h3 className="mt-4 serif text-3xl font-normal tracking-[-0.025em] text-[#292820] sm:text-4xl">
                  A little about you.
                </h3>

                <p className="mt-4 max-w-[560px] text-xs font-light leading-7 text-[#777063] sm:text-sm">
                  Your words matter. Complete the details below with care.
                  This is an opportunity to share where you are and what
                  is calling you forward.
                </p>
              </div>

              {/* Existing application form */}
              <BeginForm />

            </div>

            {/* Bottom frame */}
            <div className="flex flex-col justify-between gap-3 border border-t-0 border-[#c9b997]/70 bg-[#eae3d5]/60 px-6 py-5 sm:flex-row sm:items-center sm:px-10">
              <span className="text-[8px] uppercase tracking-[0.2em] text-[#8d806b]">
                A THOUGHTFUL BEGINNING
              </span>

              <span className="serif text-sm italic text-[#a58b60]">
                Take your time. There is no rush.
              </span>
            </div>

          </div>

          {/* Closing note */}
          <div className="mx-auto mt-20 max-w-[600px] text-center sm:mt-28">

            <span className="text-[8px] uppercase tracking-[0.3em] text-[#a58b60]">
              THE HOUSE OF LEGACY ALCHEMY™
            </span>

            <p className="mt-5 serif text-2xl italic leading-relaxed text-[#75664f] sm:text-3xl">
              Every meaningful journey begins with a willingness to listen.
            </p>

            <div className="mt-9 flex items-center justify-center gap-4">
              <span className="h-px w-12 bg-[#b59b70]/60" />
              <Link
                href="/"
                className="text-[9px] uppercase tracking-[0.22em] text-[#85765d] transition-colors duration-300 hover:text-[#a58b60]"
              >
                Return to the House
              </Link>
              <span className="h-px w-12 bg-[#b59b70]/60" />
            </div>

          </div>
        </div>
      </section>
    </main>
  );
}
