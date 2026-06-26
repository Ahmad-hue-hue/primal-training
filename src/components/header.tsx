"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import MobileNav from "@/components/mobile-nav";

const navLinks = [
  { href: "/", label: "HOME" },
  { href: "/about", label: "ABOUT" },
];

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b transition-all duration-300 ${
        scrolled
          ? "border-black/5 bg-lavender/80 shadow-md backdrop-blur-xl backdrop-saturate-150"
          : "border-black/10 bg-lavender/95 shadow-sm"
      }`}
    >
      <div className="page-shell flex h-[50px] items-center justify-between px-4 md:h-20 md:px-6">
        <Link
          href="/"
          className="flex min-h-11 items-center gap-2 transition-opacity hover:opacity-80"
          aria-label="Primal Training home"
        >
          <Image
            src="/images/logo.svg"
            alt="Primal Training logo"
            width={181}
            height={27}
            className="h-4 w-auto md:h-6"
            priority
          />
        </Link>

        <nav
          className="hidden items-center gap-10 md:flex lg:gap-14"
          aria-label="Primary"
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`nav-link min-h-11 font-mono text-base font-normal leading-11 ${
                pathname === link.href ? "nav-link-active" : ""
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/reserve"
            className="cta-button-primary h-10 w-[200px] shadow-sm hover:shadow-md"
          >
            RESERVE YOUR SPOT
          </Link>
        </nav>

        <MobileNav />
      </div>
    </header>
  );
}
