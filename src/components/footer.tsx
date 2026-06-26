import Image from "next/image";
import Link from "next/link";

const openingHours = [
  { day: "MON - FRI", hours: "5:00 – 23:00" },
  { day: "SATURDAYS", hours: "8:00 – 16:00" },
  { day: "SUNDAYS", hours: "8:00 – 13:00" },
  { day: "HOLIDAYS", hours: "8:00 – 16:00" },
];

const socialLinks = ["Instagram", "X", "LinkedIn", "Spotify"];

export default function Footer() {
  return (
    <footer className="border-t border-black bg-lavender">
      <div className="page-shell px-4 py-8 sm:px-6 md:py-10">
        <div className="flex flex-col gap-8 border-b border-black/10 pb-10 md:flex-row md:items-end md:justify-between md:pb-16">
          <Image
            src="/images/logo.svg"
            alt="Primal Training logo"
            width={240}
            height={36}
            className="h-auto w-40 md:w-60"
          />
          <p className="font-instrument text-4xl font-bold tracking-[-0.075em] sm:text-5xl md:text-6xl">
            PrimalTraining
          </p>
        </div>

        <div className="grid gap-10 pt-10 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <p className="font-anek text-lg font-black sm:text-[22px]">
              CONTACT
            </p>
            <div className="mt-4 flex flex-wrap gap-x-1">
              <span className="font-anek font-semibold">Email:</span>
              <a
                href="mailto:hello@figma.com"
                className="font-anek font-semibold transition hover:text-gray-500"
              >
                hello@figma.com
              </a>
            </div>
            <div className="mt-1 flex flex-wrap gap-x-1">
              <span className="font-anek font-semibold">Phone:</span>
              <a
                href="tel:+12035555555"
                className="font-anek font-semibold transition hover:text-gray-500"
              >
                (203) 555-5555
              </a>
            </div>
          </div>

          <div>
            <p className="font-anek text-lg font-black sm:text-[22px]">
              OPENING HOURS
            </p>
            <div className="mt-4 space-y-3">
              {openingHours.map(({ day, hours }) => (
                <div
                  key={day}
                  className="flex max-w-sm items-center justify-between gap-4"
                >
                  <p className="font-anek font-bold">{day}</p>
                  <p className="font-anek font-bold">{hours}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="sm:col-span-2 lg:col-span-1">
            <p className="font-anek text-lg font-black sm:text-[18px]">SOCIAL</p>
            <div className="mt-4 flex flex-col gap-2">
              {socialLinks.map((link) => (
                <Link
                  key={link}
                  href="#"
                  className="min-h-11 font-anek font-bold underline underline-offset-2 transition hover:text-gray-500"
                >
                  {link}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
