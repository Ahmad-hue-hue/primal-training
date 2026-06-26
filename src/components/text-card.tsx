import Link from "next/link";

interface TextCardProps {
  isFirst?: boolean;
  isLast?: boolean;
  title?: string;
  subtitle?: string;
}

export default function TextCard({
  isFirst = false,
  isLast = false,
  title,
  subtitle,
}: TextCardProps) {
  return (
    <div className="feature-row group flex min-h-[140px] items-center border-t border-black/80 px-4 py-8 transition-colors duration-300 hover:bg-white/40 sm:min-h-[180px] sm:px-8 md:px-10">
      <div className="w-full max-w-[400px] border-l-2 border-transparent pl-4 transition-all duration-300 group-hover:border-purple group-hover:pl-5">
        {isFirst ? (
          <h2 className="font-inter text-xl font-bold sm:text-2xl md:text-[40px]">
            {title}
          </h2>
        ) : (
          <div className="flex flex-col justify-center gap-1">
            <h3 className="font-inter text-lg font-bold sm:text-xl md:text-2xl">
              {title}
            </h3>
            <p className="font-inter text-[15px] leading-relaxed text-black/75 md:text-[17px]">
              {subtitle}
            </p>
          </div>
        )}
        {isLast ? (
          <div className="mt-4">
            <Link
              href="/reserve"
              className="cta-button-secondary shadow-sm hover:shadow-md"
            >
              VIEW CLASSES
            </Link>
          </div>
        ) : null}
      </div>
    </div>
  );
}
