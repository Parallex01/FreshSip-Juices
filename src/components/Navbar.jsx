
import { useState } from "react";

const links = [
  { label: "Home", href: "#home" },
  { label: "Menu", href: "#menu" },
  { label: "Combos", href: "#combos" },
  { label: "About Us", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar({ cartCount = 0, onCartClick }) {
  const [open, setOpen] = useState(false);

  const closeMenu = () => setOpen(false);

  return (
    <header className="sticky top-0 z-50 w-full">

      {/* Announcement bar */}
      <div className="bg-sip-orange px-4 py-2 text-center text-[10px] font-semibold tracking-wider text-white sm:text-xs">
        100% FRESH FRUITS • NO ADDED SUGAR • FREE HOME DELIVERY • ORDER NOW
      </div>

      {/* Main navbar */}
      <nav className="border-b border-orange-100 bg-cream/95 backdrop-blur-xl">

        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">

          {/* Logo */}
          <a
            href="#home"
            onClick={closeMenu}
            className="flex items-center gap-2 text-xl font-extrabold tracking-tight text-sip-green-dark"
          >
            <span className="grid h-9 w-9 place-items-center rounded-full bg-sip-green text-lg text-white">
              F
            </span>

            FRESH <span className="-ml-2 text-sip-orange">SIP</span>
          </a>

          {/* Desktop navigation */}
          <ul className="hidden items-center gap-8 text-sm font-medium md:flex">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="transition-colors duration-200 hover:text-sip-orange"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Right actions */}
          <div className="flex items-center gap-2">

            {/* Search */}
            <a
              href="#menu"
              aria-label="Search menu"
              className="rounded-full p-2 transition hover:bg-orange-100"
            >
              <svg
                width="19"
                height="19"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-4-4" />
              </svg>
            </a>

            {/* Cart */}
            <button
              onClick={onCartClick}
              aria-label={`Shopping cart, ${cartCount} items`}
              className="relative rounded-full p-2 transition hover:bg-orange-100"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M3 3h2l2.4 12.5a2 2 0 0 0 2 1.5h8.8a2 2 0 0 0 2-1.6L22 8H6" />
                <circle cx="10" cy="21" r="1" />
                <circle cx="18" cy="21" r="1" />
              </svg>

              {cartCount > 0 && (
                <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-sip-orange px-1 text-[10px] font-bold text-white">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Order button */}
            <a
              href="#menu"
              className="hidden rounded-full bg-sip-orange px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-sip-orange-dark sm:inline-block"
            >
              Order Now
            </a>

            {/* Mobile menu toggle */}
            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((previous) => !previous)}
              className="rounded-full p-2 transition hover:bg-orange-100 md:hidden"
            >
              {open ? (
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M18 6 6 18M6 6l12 12" />
                </svg>
              ) : (
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M4 7h16M4 12h16M4 17h16" />
                </svg>
              )}
            </button>

          </div>
        </div>

        {/* Mobile navigation */}
        <div
          className={`grid transition-all duration-300 ease-in-out md:hidden ${
            open
              ? "grid-rows-[1fr] opacity-100"
              : "grid-rows-[0fr] opacity-0"
          }`}
        >
          <div className="overflow-hidden">
            <ul className="border-t border-orange-100 px-5 py-3">
              {links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={closeMenu}
                    className="block border-b border-orange-50 py-3 text-sm font-medium transition hover:pl-2 hover:text-sip-orange last:border-0"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

      </nav>
    </header>
  );
}
