interface TitleProps {
  title: string;
  titleTwo: string;
}

export default function Title({ title, titleTwo }: TitleProps) {
  return (
    <section className="page-shell px-4 py-8 sm:px-6 md:py-10">
      <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:gap-2 md:gap-4">
        <span className="font-anek text-[clamp(1.75rem,8vw,6.25rem)] font-extrabold uppercase leading-none">
          {title}
        </span>
        <span className="font-anek text-[clamp(1.75rem,8vw,6.25rem)] font-extrabold uppercase leading-none text-purple-accent">
          {titleTwo}
        </span>
      </div>
    </section>
  );
}
