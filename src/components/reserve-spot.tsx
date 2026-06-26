import Link from "next/link";
import ScrollReveal from "@/components/scroll-reveal";

interface ReserveSpotProps {
  color?: string;
  title: string;
  subtitle: string;
  buttonClassName?: string;
}

export default function ReserveSpot({
  color = "gradient-cta",
  title,
  subtitle,
  buttonClassName = "bg-white",
}: ReserveSpotProps) {
  return (
    <ScrollReveal>
      <section
        className={`relative flex min-h-[280px] flex-col items-center justify-center overflow-hidden px-4 py-12 text-center sm:px-8 sm:py-16 md:min-h-[480px] ${color}`}
      >
        <div
          aria-hidden
          className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/20 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-purple/30 blur-3xl"
        />
        <p className="relative mb-4 font-mono text-sm uppercase tracking-[0.25em] text-black/70 md:text-lg">
          {title}
        </p>
        <h2 className="relative max-w-4xl text-2xl font-bold md:text-5xl">
          {subtitle}
        </h2>
        <Link
          href="/reserve"
          className={`cta-button relative mt-8 shadow-lg hover:scale-[1.02] hover:shadow-xl md:mt-10 ${buttonClassName}`}
        >
          RESERVE YOUR SPOT
        </Link>
      </section>
    </ScrollReveal>
  );
}
