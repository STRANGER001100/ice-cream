import { FOODPANDA_URL, PHONE_DISPLAY, PHONE_TEL } from "../data/content";
import Reveal from "./Reveal";

export default function OrderCTA() {
  return (
    <section className="relative overflow-hidden bg-[#3a2318] py-24 text-center sm:py-28">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 h-96 w-96 -translate-x-1/2 rounded-full bg-[#e2a92f]/10 blur-3xl"
      />
      <div className="relative mx-auto max-w-3xl px-5 sm:px-8">
        <Reveal>
          <h2 className="font-serif text-4xl font-bold leading-tight text-[#fff6e5] sm:text-5xl">
            Your craving is waiting.
          </h2>
          <p className="mt-5 text-lg text-[#e9d8c4]">
            Pick up your favorite dessert or get Sweet Spoon delivered.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href={FOODPANDA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full rounded-full bg-[#e2a92f] px-8 py-4 text-sm font-semibold uppercase tracking-wide text-[#3a2318] shadow-lg shadow-black/30 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#f5d68a] sm:w-auto"
            >
              Order on Foodpanda
            </a>
            <a
              href={PHONE_TEL}
              className="w-full rounded-full border-2 border-[#fff6e5]/30 px-8 py-4 text-sm font-semibold uppercase tracking-wide text-[#fff6e5] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#fff6e5] sm:w-auto"
            >
              Call Sweet Spoon
            </a>
          </div>
          <p className="mt-6 text-sm text-[#c9b299]">{PHONE_DISPLAY}</p>
        </Reveal>
      </div>
    </section>
  );
}
