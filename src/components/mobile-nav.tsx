"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const navLinks = [
  { href: "/", label: "HOME" },
  { href: "/about", label: "ABOUT" },
];

export default function MobileNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-black/10 bg-white/70 px-3 font-mono text-sm font-medium shadow-sm backdrop-blur-sm transition hover:bg-white"
        onClick={() => setOpen((value) => !value)}
      >
        {open ? "✕" : "☰"}
      </button>

      {open ? (
        <>
          <button
            type="button"
            aria-label="Close menu overlay"
            className="fixed inset-0 z-40 bg-black/30 backdrop-blur-sm transition-opacity"
            onClick={() => setOpen(false)}
          />
          <div
            id="mobile-menu"
            className="fixed inset-x-3 top-[58px] z-50 overflow-hidden rounded-2xl border border-black/10 bg-lavender/95 p-5 shadow-2xl backdrop-blur-xl"
          >
            <nav className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`min-h-11 rounded-lg px-3 font-mono text-base font-normal leading-11 transition ${
                    pathname === link.href
                      ? "bg-purple/30 font-medium"
                      : "hover:bg-black/5"
                  }`}
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/reserve"
                className="cta-button-primary mt-2 w-full shadow-md"
                onClick={() => setOpen(false)}
              >
                RESERVE YOUR SPOT
              </Link>
            </nav>
          </div>
        </>
      ) : null}
    </div>
  );
}
