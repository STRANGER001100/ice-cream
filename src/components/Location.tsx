import {
  ADDRESS_LINE1,
  ADDRESS_LINE2,
  MAPS_URL,
  PHONE_DISPLAY,
  PHONE_TEL,
} from "../data/content";
import Reveal from "./Reveal";

export default function Location() {
  return (
    <section id="location" className="bg-[#fffaf2] py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a97728]">
            Visit Us
          </span>
          <h2 className="mt-4 font-serif text-4xl font-bold leading-tight text-[#3a2318] sm:text-5xl">
            Find Sweet Spoon
          </h2>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-2">
          <Reveal>
            <div className="relative h-full min-h-[320px] overflow-hidden rounded-[2rem] shadow-xl shadow-[#3a2318]/10">
              <iframe
                title="Sweet Spoon Location Map"
                src="https://www.google.com/maps?q=423+Block+E+Pia+Housing+Scheme+Lahore+Pakistan&output=embed"
                className="h-full w-full min-h-[320px] border-0 grayscale-[15%]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="flex h-full flex-col justify-center rounded-[2rem] bg-white p-10 shadow-[0_10px_35px_-18px_rgba(58,35,24,0.3)]">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-[#fff0cf] text-[#a97728]">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} className="h-6 w-6">
                    <path d="M12 21s-7-6.1-7-11a7 7 0 1 1 14 0c0 4.9-7 11-7 11Z" strokeLinecap="round" strokeLinejoin="round" />
                    <circle cx="12" cy="10" r="2.5" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-serif text-xl font-semibold text-[#3a2318]">
                    Address
                  </h3>
                  <p className="mt-1 text-[#6b5142]">
                    {ADDRESS_LINE1}
                    <br />
                    {ADDRESS_LINE2}
                  </p>
                </div>
              </div>

              <div className="mt-8 flex items-start gap-4">
                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-[#fff0cf] text-[#a97728]">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} className="h-6 w-6">
                    <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.3 1.8.6 2.7a2 2 0 0 1-.4 2.1L8 9.9a16 16 0 0 0 6 6l1.4-1.4a2 2 0 0 1 2.1-.4c.9.3 1.8.5 2.7.6a2 2 0 0 1 1.8 2.2Z" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-serif text-xl font-semibold text-[#3a2318]">
                    Phone
                  </h3>
                  <p className="mt-1 text-[#6b5142]">{PHONE_DISPLAY}</p>
                </div>
              </div>

              <div className="mt-9 flex flex-col gap-4 sm:flex-row">
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 rounded-full bg-[#3a2318] px-6 py-4 text-center text-sm font-semibold uppercase tracking-wide text-[#fff6e5] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#2a1810]"
                >
                  Get Directions
                </a>
                <a
                  href={PHONE_TEL}
                  className="flex-1 rounded-full border-2 border-[#3a2318]/15 bg-white px-6 py-4 text-center text-sm font-semibold uppercase tracking-wide text-[#3a2318] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#e2a92f]"
                >
                  Call Now
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
