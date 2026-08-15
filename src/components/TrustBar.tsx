import Reveal from "./Reveal";

const STATS = [
  { value: "4.5★", label: "Google Rating" },
  { value: "17+", label: "Reviews" },
  { value: "Takeout", label: "Available" },
  { value: "Delivery", label: "Available" },
];

export default function TrustBar() {
  return (
    <section className="border-y border-[#3a2318]/10 bg-[#fff6e5]">
      <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8">
        <Reveal>
          <div className="grid grid-cols-2 gap-8 text-center lg:grid-cols-4">
            {STATS.map((stat) => (
              <div key={stat.label} className="flex flex-col items-center gap-1">
                <span className="font-serif text-3xl font-bold text-[#3a2318] sm:text-4xl">
                  {stat.value}
                </span>
                <span className="text-xs font-semibold uppercase tracking-[0.15em] text-[#a97728]">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
