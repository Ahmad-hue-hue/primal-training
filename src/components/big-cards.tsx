import Link from "next/link";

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
    <div className="flex w-full flex-col justify-between border-b border-black md:w-[30%] md:border-b-0 md:border-l md:border-black">
      <div className="flex h-full min-h-[220px] flex-col justify-between bg-lavender p-4 sm:p-6 md:min-h-[320px] md:p-8">
        <div className="flex h-full flex-col justify-between gap-4">
          <h2 className="text-2xl font-bold leading-tight sm:text-3xl md:text-5xl">
            {title}
          </h2>
          <p className="max-w-prose text-base leading-relaxed md:text-lg">
            {subtitle}
          </p>
        </div>
        {isFirst && (
          <Link href="/about" className="cta-button-secondary mt-5 w-fit">
            ABOUT US
          </Link>
        )}
      </div>
    </div>
  );
}
