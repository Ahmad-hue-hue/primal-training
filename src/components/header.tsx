import Image from "next/image";
import Link from "next/link";
import MobileNav from "@/components/mobile-nav";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-black/10 bg-lavender shadow-sm">
      <div className="page-shell flex h-[50px] items-center justify-between px-4 md:h-20 md:px-6">
        <Link
          href="/"
          className="flex min-h-11 items-center gap-2"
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
          className="hidden items-center gap-10 lg:gap-[60px] md:flex"
          aria-label="Primary"
        >
          <Link
            href="/"
            className="min-h-11 font-mono text-base font-normal leading-11 transition hover:text-neutral-500"
          >
            HOME
          </Link>
          <Link
            href="/about"
            className="min-h-11 font-mono text-base font-normal leading-11 transition hover:text-neutral-500"
          >
            ABOUT
          </Link>
          <Link href="/reserve" className="cta-button-primary h-10 w-[200px]">
            RESERVE YOUR SPOT
          </Link>
        </nav>

        <MobileNav />
      </div>
    </header>
  );
}
