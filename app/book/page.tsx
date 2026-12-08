import Image from "next/image";
import Link from "next/link";
import copy from "@/lib/copy.json";

const c = copy as Record<string, string[]>;



export default function Page() {
  const book = c["book"] ?? [];
  const title = book[0] ?? "The Book of Remembrance";
  const lines = book.slice(1);

  const authorPattern = /\b(Dr\.?\s*V|Will|SHREYA|BHUMICA|DARIA|GABBIE|NIA|AAILA|NISHA|CHRISTINE|MARCIA|YULIA)\b/gi;

const isAuthorName = (text: string) =>
  /^(|Dr\.?\s*V|Will|SHREYA|BHUMICA|DARIA|GABBIE|NIA|AAILA|NISHA|CHRISTINE|MARCIA|YULIA)$/i.test(
    text.trim(),
  );

const renderHighlightedAuthors = (text: string) => {
  const parts = text.split(authorPattern);

  return parts.map((part, index) =>
    isAuthorName(part) ? (
      <span key={index} className="serif italic font-semibold text-[#a58b60]">
        {part}
      </span>
    ) : (
      part
    ),
  );
};

const returnLine = lines.find((line) =>
  line.toLowerCase().includes("return to the book of remembrance")
);

const manuscriptLines = lines.filter(
  (line) => !line.toLowerCase().includes("return to the book of remembrance")
);

  return (
    <main className="min-h-screen bg-[#f6f3ec] text-[#292820]">
      {/* OPENING ENCOUNTER */}
      <section className="px-5 pb-20 pt-10 sm:px-10 sm:pb-28 sm:pt-16">
        <div className="mx-auto max-w-[1200px]">
          {/* Breadcrumb */}
          <div className="mb-10 flex items-center gap-3 text-[9px] uppercase tracking-[0.2em] text-[#968b78]">
            <Link href="/" className="transition-colors hover:text-[#a58b60]">
              The House
            </Link>
            <span>/</span>
            <span className="text-[#a58b60]">The Book</span>
          </div>

          {/* Centered opening image */}
          <div className="mx-auto max-w-full">
            <div className="group relative aspect-[1.2/1] overflow-hidden bg-[#ded5c7]">
              <Image
                src="/images/book.png"
                alt="The Book of Remembrance"
                fill
                priority
                sizes="(max-width: 640px) 100vw, 560px"
                className="object-cover object-center transition-transform duration-[1800ms] group-hover:scale-[1.02]"
              />
            </div>
          </div>

          {/* Title and opening copy */}
          <div className="mt-7 max-w-[560px]">
            <h1 className="serif text-3xl font-normal leading-tight tracking-tight sm:text-4xl">
              {title}
            </h1>

            <div className="mt-4 space-y-2">
              {lines.slice(0, 2).map((line, index) => (
                <p
                  key={index}
                  className="text-base leading-relaxed text-[#70695d] sm:text-lg"
                >
                  {renderHighlightedAuthors(line)}
                </p>
              ))}
            </div>

            <div className="mt-9 flex justify-center">
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#c9bda9] serif text-lg text-[#8d795c]">
                ↓
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* FULL MANUSCRIPT — NORMAL DOCUMENT FLOW */}
      <section className="border-t border-[#d9d0c1] bg-[#f1ede5] px-6 py-20 sm:px-10 sm:py-28">
        <div className="mx-auto max-w-[1200px]">
          <article className="max-w-[760px]">
            <div className="space-y-8 sm:space-y-10">
              {manuscriptLines.slice(2).map((line, index) => {
                const author = isAuthorName(line);

                return (
                  <p
                    key={index}
                    className={
                      author
                        ? "border-l border-[#b59b70] pl-5 pt-1 font-sans text-[11px] font-medium uppercase tracking-[0.28em] text-[#a58b60] sm:pl-7"
                        : "text-[16px] font-normal leading-[1.9] text-[#625c51] sm:leading-[2]"
                    }
                  >
                    {author ? line : renderHighlightedAuthors(line)}
                  </p>
                );
              })}
            </div>

            {/* <div className="space-y-8 sm:space-y-10">
  {manuscriptLines.slice(2).map((line, index) => (
    <p
      key={index}
      className="text-[16px] font-normal leading-[1.9] text-[#625c51] sm:leading-[2]"
    >
      {renderHighlightedAuthors(line)}
    </p>
  ))}
</div> */}

{returnLine && (
  <div className="mt-16 border-t border-[#cfc4b2] pt-10">
    <Link
      href="/book"
      className="group inline-flex min-h-[58px] items-center justify-between gap-10 border border-[#a58b60] bg-[#292820] px-7 py-4 text-[#f6f3ec] transition-all duration-500 hover:bg-[#a58b60] hover:text-white sm:min-w-[320px]"
    >
      <span className="text-[9px] uppercase tracking-[0.2em]">
        Return to the Book of Remembrance
      </span>

      <span className="text-xl transition-transform duration-300 group-hover:-translate-x-2">
        ←
      </span>
    </Link>
  </div>
)}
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
              Every life leaves a story.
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
