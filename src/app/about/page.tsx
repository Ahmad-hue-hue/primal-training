import Image from "next/image";
import Footer from "@/components/footer";
import Header from "@/components/header";
import ReserveSpot from "@/components/reserve-spot";

export default function AboutPage() {
  return (
    <>
      <Header />
      <main id="main-content">
        <section className="page-shell px-4 py-10 sm:px-6 md:py-16">
          <h1 className="font-anek text-[clamp(2.5rem,12vw,7.5rem)] font-extrabold uppercase leading-none">
            ABOUT US
          </h1>
        </section>

        <section className="grid border-t border-black md:grid-cols-2">
          <div className="flex min-h-[220px] items-end bg-purple p-6 sm:p-8 md:min-h-[320px] md:p-10">
            <p className="font-anek text-2xl font-extrabold uppercase leading-tight sm:text-3xl md:text-5xl">
              TAP INTO YOUR PRIMAL POWER. FORGE A STRONGER YOU.
            </p>
          </div>
          <div className="relative aspect-[854/960] w-full md:aspect-auto md:min-h-[320px]">
            <Image
              src="/images/community.jpg"
              alt="Gym community fist bump over a barbell"
              fill
              className="object-cover grayscale"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        </section>

        <section className="grid border-t border-black md:grid-cols-[1.2fr_0.8fr]">
          <div className="bg-purple p-6 sm:p-8 md:p-10">
            <h2 className="font-anek text-xl font-extrabold uppercase sm:text-2xl md:text-3xl">
              OUR VISION
            </h2>
            <p className="mt-6 max-w-xl font-inter text-base leading-relaxed md:text-lg">
              Primal Training is committed to delivering a training experience
              rooted in raw strength, functional fitness, and unwavering community
              support. We empower our members to tap into their primal power,
              achieve their goals, and live a life of strength, resilience, and
              unwavering determination.
            </p>
          </div>
          <div className="relative aspect-[854/600] w-full md:aspect-auto md:min-h-[360px]">
            <Image
              src="/images/training.png"
              alt="Athletes performing barbell squats"
              fill
              className="object-cover grayscale"
              sizes="(max-width: 768px) 100vw, 40vw"
            />
          </div>
        </section>

        <section className="grid border-t border-black md:grid-cols-2">
          <div className="relative aspect-[854/480] w-full md:aspect-auto md:min-h-[360px]">
            <Image
              src="/images/hero.png"
              alt="Athlete preparing for a lift"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
          <div className="flex flex-col justify-center bg-lavender p-6 sm:p-8 md:p-10">
            <h2 className="font-anek text-2xl font-extrabold uppercase md:text-4xl">
              DYNAMIC OPEN GYM
            </h2>
            <p className="mt-6 max-w-xl font-inter text-base leading-relaxed md:text-lg">
              Our facility is the optimal environment for strength training and
              performance, fully equipped with top-of-the-line tools, ample
              training areas, and a focus on functional movement.
            </p>
          </div>
        </section>

        <section className="relative min-h-[320px] border-t border-black md:min-h-[480px]">
          <Image
            src="/images/reconnect.png"
            alt="Athlete performing an overhead press"
            fill
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-4 py-8 sm:px-6 md:px-10 md:py-10">
            <p className="max-w-xl font-anek text-xl font-extrabold uppercase leading-tight text-white sm:text-2xl md:text-4xl">
              WE&apos;VE CREATED A SPACE
              <br />
              WHERE YOU CAN RECONNECT
              <br />
              WITH YOUR PRIMAL SELF.
            </p>
          </div>
        </section>

        <ReserveSpot
          title="WHAT WE BELIEVE IN"
          subtitle="JOIN THE PRIMAL TRIBE TODAY!"
          buttonClassName="bg-purple shadow-md"
        />
      </main>
      <Footer />
    </>
  );
}
