import { useState } from "react";
import { MENU_CATEGORIES, FOODPANDA_URL } from "../data/content";
import Reveal from "./Reveal";
import { cn } from "../utils/cn";

export default function Menu() {
  const [active, setActive] = useState(MENU_CATEGORIES[0].title);
  const activeCategory = MENU_CATEGORIES.find((c) => c.title === active)!;

  return (
    <section id="menu" className="bg-[#fffaf2] py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a97728]">
            Our Menu
          </span>
          <h2 className="mt-4 font-serif text-4xl font-bold leading-tight text-[#3a2318] sm:text-5xl">
            A taste of what we serve
          </h2>
          <p className="mt-4 text-[#6b5142]">
            A growing menu of ice cream, shakes, cold coffee and desserts —
            crafted fresh at Sweet Spoon.
          </p>
        </Reveal>

        <Reveal delay={80}>
          <div className="mt-12 flex flex-wrap justify-center gap-3">
            {MENU_CATEGORIES.map((cat) => (
              <button
                key={cat.title}
                onClick={() => setActive(cat.title)}
                className={cn(
                  "rounded-full px-6 py-3 text-sm font-semibold uppercase tracking-wide transition-all duration-300",
                  active === cat.title
                    ? "bg-[#3a2318] text-[#fff6e5] shadow-md"
                    : "bg-white text-[#6b5142] hover:bg-[#f5e6c8]"
                )}
              >
                {cat.title}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="mt-12">
          {activeCategory.items.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              {activeCategory.items.map((item, i) => (
                <Reveal key={item.name} delay={i * 80}>
                  <div className="flex items-center gap-5 rounded-3xl bg-white p-4 shadow-[0_8px_30px_-18px_rgba(58,35,24,0.3)] transition-all duration-300 hover:shadow-[0_15px_35px_-15px_rgba(58,35,24,0.3)]">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-24 w-24 flex-shrink-0 rounded-2xl object-cover sm:h-28 sm:w-28"
                    />
                    <div>
                      <h3 className="font-serif text-lg font-semibold text-[#3a2318] sm:text-xl">
                        {item.name}
                      </h3>
                      <p className="mt-1 text-sm text-[#6b5142]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          ) : (
            <Reveal>
              <div className="rounded-3xl border-2 border-dashed border-[#3a2318]/15 bg-white/60 p-12 text-center">
                <p className="text-[#6b5142]">
                  More {activeCategory.title.toLowerCase()} coming soon.
                  Check our Foodpanda page for the latest additions.
                </p>
              </div>
            </Reveal>
          )}
        </div>

        <Reveal delay={100} className="mt-14 text-center">
          <a
            href={FOODPANDA_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block rounded-full border-2 border-[#3a2318] px-8 py-4 text-sm font-semibold uppercase tracking-wide text-[#3a2318] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#3a2318] hover:text-[#fff6e5]"
          >
            View Full Menu
          </a>
        </Reveal>
      </div>
    </section>
  );
}
