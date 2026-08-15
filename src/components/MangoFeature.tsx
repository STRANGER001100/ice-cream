import Reveal from "./Reveal";

export default function MangoFeature() {
  return (
    <section className="relative overflow-hidden bg-[#3a2318] py-24 sm:py-28">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16">
        <Reveal className="relative order-2 lg:order-1">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#e2a92f]">
            Seasonal Spotlight
          </span>
          <h2 className="mt-4 font-serif text-4xl font-bold leading-tight text-[#fff6e5] sm:text-5xl">
            Mango season. Sweet Spoon style.
          </h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-[#e9d8c4]">
            Mango is one of Sweet Spoon's most-loved flavors, praised by
            customers for its rich taste and creamy texture.
          </p>
          <a
            href="#menu"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector("#menu")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="mt-9 inline-block rounded-full bg-[#e2a92f] px-8 py-4 text-sm font-semibold uppercase tracking-wide text-[#3a2318] shadow-lg shadow-black/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#f5d68a]"
          >
            Try Mango Favorites
          </a>
        </Reveal>

        <Reveal delay={120} className="order-1 lg:order-2">
          <div className="relative overflow-hidden rounded-[2.5rem] shadow-2xl shadow-black/40">
            <img
              src="/images/mango-feature.jpg"
              alt="Fresh mangoes and mango ice cream"
              className="aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-105"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
