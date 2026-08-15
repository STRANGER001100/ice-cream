import { FOODPANDA_URL, PHONE_DISPLAY, PHONE_TEL } from "../data/content";

const LINKS = [
  { label: "Home", href: "#home" },
  { label: "Menu", href: "#menu" },
  { label: "About", href: "#about" },
  { label: "Reviews", href: "#reviews" },
  { label: "Location", href: "#location" },
];

export default function Footer() {
  const handleClick = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-[#2a1810] py-16 text-[#e9d8c4]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <h3 className="font-serif text-2xl font-semibold text-[#fff6e5]">
              Sweet Spoon
            </h3>
            <p className="mt-3 text-sm text-[#c9b299]">Thick. Creamy. Delicious.</p>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#e2a92f]">
              Explore
            </h4>
            <ul className="mt-4 space-y-3">
              {LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleClick(link.href);
                    }}
                    className="text-sm text-[#e9d8c4] transition-colors hover:text-[#e2a92f]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#e2a92f]">
              Order
            </h4>
            <ul className="mt-4 space-y-3">
              <li>
                <a
                  href={FOODPANDA_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-[#e9d8c4] transition-colors hover:text-[#e2a92f]"
                >
                  Order on Foodpanda
                </a>
              </li>
              <li>
                <a
                  href={PHONE_TEL}
                  className="text-sm text-[#e9d8c4] transition-colors hover:text-[#e2a92f]"
                >
                  {PHONE_DISPLAY}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#e2a92f]">
              Visit
            </h4>
            <p className="mt-4 text-sm leading-relaxed text-[#e9d8c4]">
              423, Block E, Pia Housing Scheme, Lahore
            </p>
          </div>
        </div>

        <div className="mt-14 border-t border-[#fff6e5]/10 pt-8 text-center text-xs text-[#a68b70]">
          &copy; {new Date().getFullYear()} Sweet Spoon. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
