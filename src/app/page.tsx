import Image from "next/image";
import BigCards from "@/components/big-cards";
import Footer from "@/components/footer";
import Header from "@/components/header";
import ReserveSpot from "@/components/reserve-spot";
import TextCard from "@/components/text-card";
import Title from "@/components/title";

export default function Home() {
  return (
    <>
      <Header />
      <main id="main-content">
        <Title title="Train Hard. " titleTwo="live Better" />

        <section className="section-stack border-t border-black bg-lavender md:flex-row">
          <div className="relative aspect-[16/10] w-full md:aspect-auto md:min-h-[480px] md:w-[70%]">
            <Image
              src="/images/hero.png"
              alt="Athletes training with box jumps in the gym"
              fill
              className="object-cover"
              priority
              sizes="(max-width: 768px) 100vw, 70vw"
            />
          </div>
          <BigCards
            isFirst
            title="FOR THE COMMITTED"
            subtitle="Train like an athlete with top-tier equipment and expert programming. Whether you're building muscle or breaking PRs, we help you push past limits."
          />
        </section>

        <section className="section-stack flex-col-reverse bg-lavender md:flex-row md:border md:border-black">
          <BigCards
            title="DYNAMIC OPEN GYM"
            subtitle="Our facility is the optimal environment for strength training and performance, fully equipped with top-of-the-line tools, ample training areas, and a focus on functional movement."
          />
          <BigCards
            title="GUIDED BY EXPERTS"
            subtitle="Our facility is the optimal environment for strength training and performance, fully equipped with top-of-the-line tools, ample training areas, and a focus on functional movement."
          />
          <div className="relative aspect-[427/479] w-full md:aspect-auto md:min-h-[400px] md:w-[30%]">
            <Image
              src="/images/woman.png"
              alt="Athlete with battle rope in the gym"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 30vw"
            />
          </div>
        </section>

        <Title title="JOIN THE " titleTwo="COMMUNITY" />

        <section className="section-stack bg-lavender md:flex-row">
          <div className="flex w-full flex-col justify-center md:flex-1">
            <TextCard isFirst title="DISCOVER YOUR POTENTIAL" />
            <TextCard
              title="EXPERT COACHING"
              subtitle="Trainers who are passionate about your progress."
            />
            <TextCard
              title="RESULTS DRIVEN PROGRAMS"
              subtitle="Workouts that deliver tangible, measurable results."
            />
            <TextCard
              title="A SUPPORTIVE TRIBE"
              subtitle="A community that pushes you to be your best."
            />
            <TextCard isLast />
          </div>
          <div className="relative aspect-[854/600] w-full md:aspect-auto md:min-h-[600px] md:w-[65%]">
            <Image
              src="/images/training.png"
              alt="Group strength training session"
              fill
              className="object-cover grayscale"
              sizes="(max-width: 768px) 100vw, 65vw"
            />
          </div>
        </section>

        <ReserveSpot
          title="WHAT WE BELIEVE IN"
          subtitle="JOIN THE PRIMAL TRIBE TODAY!"
        />
      </main>
      <Footer />
    </>
  );
}
