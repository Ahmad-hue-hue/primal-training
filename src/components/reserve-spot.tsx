import Link from "next/link";

interface ReserveSpotProps {
  color?: string;
  title: string;
  subtitle: string;
  buttonClassName?: string;
}

export default function ReserveSpot({
  color = "bg-purple-cta",
  title,
  subtitle,
  buttonClassName = "bg-white",
}: ReserveSpotProps) {
  return (
    <section
      className={`flex min-h-[280px] flex-col items-center justify-center px-4 py-12 text-center sm:px-8 sm:py-16 md:min-h-[480px] ${color}`}
    >
      <p className="mb-4 font-mono text-sm uppercase tracking-wide md:text-lg">
        {title}
      </p>
      <h2 className="max-w-4xl text-2xl font-bold md:text-5xl">{subtitle}</h2>
      <Link
        href="/reserve"
        className={`cta-button mt-8 md:mt-10 ${buttonClassName}`}
      >
        RESERVE YOUR SPOT
      </Link>
    </section>
  );
}
