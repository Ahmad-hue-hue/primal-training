import Link from "next/link";
import ScrollReveal from "@/components/scroll-reveal";

interface BigCardsProps {
  title: string;
  subtitle: string;
  isFirst?: boolean;
}

export default function BigCards({
  title,
  subtitle,
  isFirst = false,
}: BigCardsProps) {
  return (
    <ScrollReveal className="w-full md:w-[30%]">
      <div className="feature-card group flex h-full w-full flex-col justify-between border-b border-black md:border-b-0 md:border-l md:border-black">
        <div className="flex h-full min-h-[220px] flex-col justify-between bg-lavender p-4 transition-colors duration-300 group-hover:bg-[#dfe4ff] sm:p-6 md:min-h-[320px] md:p-8">
          <div className="flex h-full flex-col justify-between gap-4">
            <h2 className="text-2xl font-bold leading-tight transition-transform duration-300 group-hover:translate-x-1 sm:text-3xl md:text-5xl">
              {title}
            </h2>
            <p className="max-w-prose text-base leading-relaxed text-black/80 md:text-lg">
              {subtitle}
            </p>
          </div>
          {isFirst ? (
            <Link
              href="/about"
              className="cta-button-secondary mt-5 w-fit shadow-sm hover:shadow-md"
            >
              ABOUT US
            </Link>
          ) : null}
        </div>
      </div>
    </ScrollReveal>
  );
}
