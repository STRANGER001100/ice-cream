import { useEffect, useState } from "react";
import { FOODPANDA_URL } from "../data/content";
import { cn } from "../utils/cn";

const LINKS = [
  { label: "Home", href: "#home" },
  { label: "Menu", href: "#menu" },
  { label: "About", href: "#about" },
  { label: "Reviews", href: "#reviews" },
  { label: "Location", href: "#location" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-[#fffaf2]/90 backdrop-blur-md shadow-[0_4px_30px_-10px_rgba(63,32,20,0.15)] py-3"
          : "bg-transparent py-5"
      )}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick("#home");
          }}
          className="font-serif text-2xl font-semibold tracking-tight text-[#3a2318]"
        >
          Sweet Spoon
        </a>

        <ul className="hidden items-center gap-9 lg:flex">
          {LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                className="relative text-sm font-medium uppercase tracking-wide text-[#5b4033] transition-colors hover:text-[#e2a92f] after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:w-0 after:bg-[#e2a92f] after:transition-all after:duration-300 hover:after:w-full"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden lg:block">
          <a
            href={FOODPANDA_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-[#3a2318] px-6 py-3 text-sm font-semibold uppercase tracking-wide text-[#fff6e5] shadow-md transition-all duration-300 hover:bg-[#e2a92f] hover:text-[#3a2318] hover:shadow-lg active:scale-95"
          >
            Order Now
          </a>
        </div>

        <button
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
          className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 lg:hidden"
        >
          <span
            className={cn(
              "block h-0.5 w-6 bg-[#3a2318] transition-transform duration-300",
              open && "translate-y-2 rotate-45"
            )}
          />
          <span
            className={cn(
              "block h-0.5 w-6 bg-[#3a2318] transition-opacity duration-300",
              open && "opacity-0"
            )}
          />
          <span
            className={cn(
              "block h-0.5 w-6 bg-[#3a2318] transition-transform duration-300",
              open && "-translate-y-2 -rotate-45"
            )}
          />
        </button>
      </nav>

      <div
        className={cn(
          "overflow-hidden transition-all duration-300 lg:hidden",
          open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        )}
      >
        <div className="mx-5 mt-4 flex flex-col gap-1 rounded-3xl bg-[#fffaf2] p-5 shadow-xl">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(link.href);
              }}
              className="rounded-xl px-4 py-3 text-base font-medium text-[#3a2318] transition-colors hover:bg-[#f5e6c8]"
            >
              {link.label}
            </a>
          ))}
          <a
            href={FOODPANDA_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 rounded-full bg-[#3a2318] px-6 py-3 text-center text-sm font-semibold uppercase tracking-wide text-[#fff6e5]"
          >
            Order Now
          </a>
        </div>
      </div>
    </header>
  );
}
