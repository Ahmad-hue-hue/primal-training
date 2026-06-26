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
    <div className="flex min-h-[140px] items-center border-t border-black px-4 py-8 sm:min-h-[180px] sm:px-8 md:px-10">
      <div className="w-full max-w-[400px]">
        {isFirst ? (
          <h2 className="font-inter text-xl font-bold sm:text-2xl md:text-[40px]">
            {title}
          </h2>
        ) : (
          <div className="flex flex-col justify-center gap-1">
            <h3 className="font-inter text-lg font-bold sm:text-xl md:text-2xl">
              {title}
            </h3>
            <p className="font-inter text-[15px] leading-relaxed md:text-[17px]">
              {subtitle}
            </p>
          </div>
        )}
        {isLast && (
          <div className="mt-4">
            <Link href="/reserve" className="cta-button-secondary">
              VIEW CLASSES
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
