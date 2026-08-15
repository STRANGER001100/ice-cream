import Reveal from "./Reveal";

const FEATURES = [
  {
    title: "Thick & Creamy",
    description: "A texture customers keep coming back for.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-7 w-7" stroke="currentColor" strokeWidth={1.6}>
        <path d="M12 3c3 3.5 5 6.5 5 9.5a5 5 0 0 1-10 0C7 9.5 9 6.5 12 3Z" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M12 21v-4" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "Genuine Flavor",
    description: "Customers specifically praise the authentic flavor.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-7 w-7" stroke="currentColor" strokeWidth={1.6}>
        <path d="M12 2v2M5 5l1.5 1.5M2 12h2M5 19l1.5-1.5M19 5l-1.5 1.5M22 12h-2M19 19l-1.5-1.5" strokeLinecap="round" />
        <circle cx="12" cy="12" r="4.5" />
      </svg>
    ),
  },
  {
    title: "Customer Favorites",
    description: "Mango and strawberry are among the most-loved choices.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-7 w-7" stroke="currentColor" strokeWidth={1.6}>
        <path d="M12 20s-7-4.35-9.5-8.5C.7 8 2.2 4.5 5.6 4a4.7 4.7 0 0 1 6.4 2 4.7 4.7 0 0 1 6.4-2c3.4.5 4.9 4 3.1 7.5C19 15.65 12 20 12 20Z" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: "Takeout + Delivery",
    description: "Get your dessert at Sweet Spoon or order it for delivery.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-7 w-7" stroke="currentColor" strokeWidth={1.6}>
        <path d="M3 7h13v9H3z" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M16 10h3l2 2.5V16h-5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="7" cy="18" r="1.6" />
        <circle cx="17.5" cy="18" r="1.6" />
      </svg>
    ),
  },
];

export default function WhySweetSpoon() {
  return (
    <section id="about" className="bg-[#fff6e5] py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a97728]">
            Why Sweet Spoon
          </span>
          <h2 className="mt-4 font-serif text-4xl font-bold leading-tight text-[#3a2318] sm:text-5xl">
            Made to satisfy every craving
          </h2>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((feature, i) => (
            <Reveal key={feature.title} delay={i * 90}>
              <div className="group h-full rounded-3xl bg-white p-8 shadow-[0_10px_35px_-18px_rgba(58,35,24,0.3)] transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_20px_45px_-15px_rgba(58,35,24,0.3)]">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#fff0cf] text-[#a97728] transition-colors duration-300 group-hover:bg-[#e2a92f] group-hover:text-[#3a2318]">
                  {feature.icon}
                </div>
                <h3 className="mt-6 font-serif text-xl font-semibold text-[#3a2318]">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#6b5142]">
                  {feature.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
