import Link from "next/link";
import Footer from "@/components/footer";
import Header from "@/components/header";

const sessions = [
  {
    title: "STRENGTH",
    schedule: [
      { label: "Weekdays at 6AM", value: "Weekends and Holidays at 8AM" },
    ],
    description:
      "Build a foundation of raw power with our comprehensive weightlifting and strength training programs.",
  },
  {
    title: "CONDITIONING",
    schedule: [
      { label: "Weekdays at 8AM", value: "Weekends and Holidays at 10AM" },
    ],
    description:
      "Push your limits with high-intensity workouts that challenge your cardiovascular endurance and build functional fitness.",
  },
  {
    title: "COMMUNITY CLASSES",
    schedule: [{ label: "Every day on the hour", value: "" }],
    description:
      "Experience the power of collective effort with our custom Workout of the Day. Push your limits alongside like-minded individuals.",
  },
];

export default function ReservePage() {
  return (
    <>
      <Header />
      <main id="main-content">
        <section className="page-shell px-4 py-10 sm:px-6 md:py-16">
          <h1 className="font-anek text-[clamp(2.5rem,12vw,7.5rem)] font-extrabold uppercase leading-none">
            BOOK A <span className="text-purple-accent">SESSION</span>
          </h1>
        </section>

        <section className="grid border-t border-black bg-lavender md:grid-cols-3">
          {sessions.map((session, index) => (
            <article
              key={session.title}
              className={`flex flex-col justify-between p-6 sm:p-8 ${
                index > 0
                  ? "border-t border-black md:border-t-0 md:border-l"
                  : ""
              }`}
            >
              <div>
                <h2 className="font-anek text-3xl font-extrabold uppercase md:text-4xl">
                  {session.title}
                </h2>
                <div className="mt-8 space-y-4 border-y border-black py-4">
                  {session.schedule.map((item) => (
                    <div key={item.label}>
                      <p className="font-inter text-sm font-semibold md:text-base">
                        {item.label}
                      </p>
                      {item.value ? (
                        <p className="font-inter text-sm md:text-base">
                          {item.value}
                        </p>
                      ) : null}
                    </div>
                  ))}
                </div>
                <p className="mt-6 font-inter text-sm leading-relaxed md:text-base">
                  {session.description}
                </p>
              </div>
              <Link
                href="/reserve"
                className="cta-button-primary mt-8 w-full max-w-[220px]"
              >
                RESERVE YOUR SPOT
              </Link>
            </article>
          ))}
        </section>

        <section className="flex flex-col items-center justify-center bg-purple px-4 py-16 text-center sm:px-8 md:py-24">
          <h2 className="font-anek text-3xl font-extrabold uppercase md:text-5xl">
            PRIMAL PERSONAL TRAINING
          </h2>
          <p className="mx-auto mt-6 max-w-3xl font-inter text-base leading-relaxed md:mt-8 md:text-lg">
            Receive personalized guidance and tailored programs designed to
            unlock your individual primal potential. Our expert coaches will
            guide you every step of the way.
          </p>
          <Link
            href="/reserve"
            className="cta-button mt-8 bg-white md:mt-10"
          >
            RESERVE YOUR SPOT
          </Link>
        </section>
      </main>
      <Footer />
    </>
  );
}
