import { FOODPANDA_URL } from "../data/content";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[95vh] items-center overflow-hidden bg-[#fffaf2] pt-28 pb-16 sm:pt-32"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -left-32 top-10 h-72 w-72 rounded-full bg-[#f5d68a]/40 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-[#f2a9a0]/30 blur-3xl"
      />

      <div className="relative mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:gap-10">
        <div className="order-2 lg:order-1">
          <div
            className="animate-[fadeUp_0.9s_ease_forwards] opacity-0"
            style={{ animationDelay: "0.05s" }}
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-[#3a2318]/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#a97728]">
              Lahore's Sweet Spot
            </span>
          </div>

          <h1
            className="mt-6 animate-[fadeUp_0.9s_ease_forwards] font-serif text-5xl font-bold leading-[1.05] tracking-tight text-[#3a2318] opacity-0 sm:text-6xl lg:text-6xl xl:text-7xl"
            style={{ animationDelay: "0.18s" }}
          >
            Scoop into
            <br />
            something <span className="text-[#e2a92f]">sweet.</span>
          </h1>

          <p
            className="mt-6 max-w-md animate-[fadeUp_0.9s_ease_forwards] text-lg leading-relaxed text-[#6b5142] opacity-0"
            style={{ animationDelay: "0.3s" }}
          >
            Thick, creamy ice cream and indulgent desserts made for serious
            cravings.
          </p>

          <div
            className="mt-9 flex animate-[fadeUp_0.9s_ease_forwards] flex-col gap-4 opacity-0 sm:flex-row"
            style={{ animationDelay: "0.42s" }}
          >
            <a
              href="#menu"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector("#menu")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="rounded-full bg-[#3a2318] px-8 py-4 text-center text-sm font-semibold uppercase tracking-wide text-[#fff6e5] shadow-lg shadow-[#3a2318]/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#2a1810] active:translate-y-0"
            >
              Explore Menu
            </a>
            <a
              href={FOODPANDA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border-2 border-[#3a2318]/15 bg-white px-8 py-4 text-center text-sm font-semibold uppercase tracking-wide text-[#3a2318] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#e2a92f] hover:text-[#a97728] active:translate-y-0"
            >
              Order on Foodpanda
            </a>
          </div>
        </div>

        <div className="order-1 lg:order-2">
          <div
            className="relative mx-auto aspect-square w-full max-w-lg animate-[fadeIn_1.1s_ease_forwards] opacity-0 sm:max-w-xl"
            style={{ animationDelay: "0.2s" }}
          >
            <div className="absolute inset-0 -rotate-3 rounded-[2.5rem] bg-gradient-to-br from-[#f5d68a] to-[#f2a9a0]" />
            <img
              src="/images/hero-icecream.jpg"
              alt="Creamy mango ice cream scoop in a waffle cone"
              className="relative h-full w-full rounded-[2.5rem] object-cover shadow-2xl shadow-[#3a2318]/30"
            />
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(24px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: scale(0.97); }
          to { opacity: 1; transform: scale(1); }
        }
        @media (prefers-reduced-motion: reduce) {
          [style*="animation"] { animation: none !important; opacity: 1 !important; }
        }
      `}</style>
    </section>
  );
}
