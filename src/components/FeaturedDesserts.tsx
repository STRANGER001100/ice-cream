import { FEATURED_PRODUCTS } from "../data/content";
import Reveal from "./Reveal";

export default function FeaturedDesserts() {
  return (
    <section className="bg-[#fffaf2] py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a97728]">
            Fan Favorites
          </span>
          <h2 className="mt-4 font-serif text-4xl font-bold leading-tight text-[#3a2318] sm:text-5xl">
            The flavors everyone's talking about
          </h2>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2">
          {FEATURED_PRODUCTS.map((item, i) => (
            <Reveal key={item.name} delay={i * 90}>
              <div className="group relative overflow-hidden rounded-[2rem] bg-white shadow-[0_10px_40px_-15px_rgba(58,35,24,0.25)] transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_25px_55px_-15px_rgba(58,35,24,0.35)]">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wide text-[#a97728] backdrop-blur-sm">
                    {item.category}
                  </span>
                </div>
                <div className="p-7">
                  <h3 className="font-serif text-2xl font-semibold text-[#3a2318]">
                    {item.name}
                  </h3>
                  <p className="mt-2 text-[#6b5142]">{item.description}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
