import ScrollReveal from "@/components/scroll-reveal";

interface TitleProps {
  title: string;
  titleTwo: string;
  eyebrow?: string;
}

export default function Title({ title, titleTwo, eyebrow }: TitleProps) {
  return (
    <section className="page-shell px-4 py-8 sm:px-6 md:py-12">
      <ScrollReveal>
        {eyebrow ? (
          <p className="mb-4 inline-flex items-center rounded-full border border-black/10 bg-white/60 px-4 py-1.5 font-mono text-xs uppercase tracking-[0.2em] text-black/70 backdrop-blur-sm sm:text-sm">
            {eyebrow}
          </p>
        ) : null}
        <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:gap-2 md:gap-4">
          <span className="font-anek text-[clamp(1.75rem,8vw,6.25rem)] font-extrabold uppercase leading-[0.95] tracking-tight">
            {title}
          </span>
          <span className="font-anek text-[clamp(1.75rem,8vw,6.25rem)] font-extrabold uppercase leading-[0.95] tracking-tight text-purple-accent">
            {titleTwo}
          </span>
        </div>
      </ScrollReveal>
    </section>
  );
}
