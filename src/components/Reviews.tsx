import { REVIEWS } from "../data/content";
import Reveal from "./Reveal";

function Stars() {
  return (
    <div className="flex gap-1 text-[#e2a92f]">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          viewBox="0 0 20 20"
          fill={i < 4 ? "currentColor" : "url(#half)"}
          className="h-4 w-4"
        >
          {i === 4 && (
            <defs>
              <linearGradient id="half">
                <stop offset="50%" stopColor="currentColor" />
                <stop offset="50%" stopColor="#e7d8c2" />
              </linearGradient>
            </defs>
          )}
          <path d="M10 1.5l2.6 5.27 5.82.85-4.21 4.1 1 5.8L10 14.9l-5.21 2.74 1-5.8-4.21-4.1 5.82-.85L10 1.5z" />
        </svg>
      ))}
    </div>
  );
}

export default function Reviews() {
  return (
    <section id="reviews" className="bg-[#fff6e5] py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a97728]">
            Loved by Lahore
          </span>
          <h2 className="mt-4 font-serif text-4xl font-bold leading-tight text-[#3a2318] sm:text-5xl">
            What our customers say
          </h2>
          <div className="mt-6 flex items-center justify-center gap-3">
            <span className="font-serif text-4xl font-bold text-[#3a2318]">4.5 / 5</span>
            <div className="flex flex-col items-start">
              <Stars />
              <span className="text-sm text-[#6b5142]">17 Google Reviews</span>
            </div>
          </div>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-3">
          {REVIEWS.map((review, i) => (
            <Reveal key={review.text} delay={i * 100}>
              <div className="flex h-full flex-col rounded-3xl bg-white p-8 shadow-[0_10px_35px_-18px_rgba(58,35,24,0.3)] transition-transform duration-500 hover:-translate-y-1.5">
                <svg viewBox="0 0 32 32" className="h-8 w-8 text-[#f2d9a1]" fill="currentColor">
                  <path d="M9.4 20.6c-2 0-3.5-.6-4.6-1.9C3.6 17.4 3 15.9 3 14c0-2.4.8-4.5 2.4-6.4C7 5.7 9 4.2 11.5 3l1.6 2.6c-1.8.9-3.2 1.9-4.1 3-.9 1.1-1.4 2.1-1.4 3.2 0 .3.1.5.2.6.6-.3 1.3-.5 2-.5 1.3 0 2.4.4 3.2 1.3.9.9 1.3 2 1.3 3.3 0 1.4-.5 2.5-1.4 3.4-.9.8-2.1 1.2-3.5 1.2Zm14 0c-2 0-3.5-.6-4.6-1.9-1.2-1.3-1.8-2.8-1.8-4.7 0-2.4.8-4.5 2.4-6.4 1.6-1.9 3.6-3.4 6.1-4.6l1.6 2.6c-1.8.9-3.2 1.9-4.1 3-.9 1.1-1.4 2.1-1.4 3.2 0 .3.1.5.2.6.6-.3 1.3-.5 2-.5 1.3 0 2.4.4 3.2 1.3.9.9 1.3 2 1.3 3.3 0 1.4-.5 2.5-1.4 3.4-.9.8-2.1 1.2-3.5 1.2Z" />
                </svg>
                <p className="mt-4 flex-1 text-[#4a3527]">"{review.text}"</p>
                <div className="mt-6 flex items-center justify-between">
                  <span className="text-sm font-semibold text-[#3a2318]">
                    {review.author}
                  </span>
                  <Stars />
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
