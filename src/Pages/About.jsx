
import {
  BookOpen,
  GraduationCap,
  Layers,
  ShieldCheck,
  Zap,
  Heart,
  Target,
  Users,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { Link } from "react-router-dom";

const values = [
  {
    icon: BookOpen,
    title: "Quality Content",
    description:
      "Carefully selected digital resources designed to provide real value and practical knowledge.",
  },
  {
    icon: Zap,
    title: "Instant Access",
    description:
      "Get your digital products instantly and start learning or creating without waiting.",
  },
  {
    icon: ShieldCheck,
    title: "Secure Shopping",
    description:
      "We aim to make your shopping experience simple, smooth, and secure.",
  },
  {
    icon: Heart,
    title: "Customer First",
    description:
      "Your experience matters. We focus on making digital learning accessible to everyone.",
  },
];

const categories = [
  {
    icon: BookOpen,
    title: "eBooks",
    description: "Explore knowledge, ideas, and practical guides.",
    link: "/ebooks",
  },
  {
    icon: GraduationCap,
    title: "Courses",
    description: "Build skills and learn something new.",
    link: "/courses",
  },
  {
    icon: Layers,
    title: "Templates",
    description: "Save time with ready-to-use digital resources.",
    link: "/templates",
  },
];

function About() {
  return (
    <main className="bg-white text-gray-900 dark:bg-gray-950 dark:text-white">

      {/* Hero */}
      <section className="relative overflow-hidden bg-[#00382e] px-6 py-24 text-white md:py-32">
        <div className="absolute -right-20 -top-24 h-80 w-80 rounded-full bg-[#edaa90]/20 blur-3xl" />
        <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-emerald-400/10 blur-3xl" />

        <div className="relative mx-auto max-w-6xl text-center">
          <span className="mb-6 inline-flex rounded-full border border-white/20 px-5 py-2 text-sm text-[#edaa90]">
            About GTStore
          </span>

          <h1 className="mx-auto max-w-4xl text-4xl font-bold leading-tight md:text-6xl">
            Making Digital Learning
            <span className="block text-[#edaa90]">
              Simple & Accessible
            </span>
          </h1>

          <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-white/75 md:text-lg">
            GTStore is your destination for useful digital products,
            eBooks, courses, and templates that help you learn, grow,
            and achieve more.
          </p>

          <Link
            to="/ebooks"
            className="mt-9 inline-flex items-center gap-2 rounded-full bg-[#edaa90] px-7 py-3.5 font-semibold text-[#00382e] transition hover:bg-white"
          >
            Explore Products <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* Our Story */}
      <section className="px-6 py-20 md:py-28">
        <div className="mx-auto grid max-w-6xl items-center gap-14 md:grid-cols-2">
          <div>
            <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[#d18e73]">
              Our Story
            </span>

            <h2 className="mt-4 text-3xl font-bold leading-tight md:text-5xl">
              Knowledge should be within everyone's reach.
            </h2>

            <p className="mt-6 leading-8 text-gray-600 dark:text-gray-400">
              We believe that learning and personal growth should be
              convenient and accessible. That's why GTStore brings
              different digital resources together in one place.
            </p>

            <p className="mt-4 leading-8 text-gray-600 dark:text-gray-400">
              Whether you want to explore a new topic, develop a skill,
              or find useful templates for your work, our goal is to
              make discovering digital products easier.
            </p>
          </div>

          <div className="rounded-3xl bg-[#f8eee9] p-8 dark:bg-gray-900 md:p-12">
            <div className="rounded-2xl bg-[#00382e] p-8 text-white md:p-10">
              <Target size={42} className="mb-7 text-[#edaa90]" />
              <h3 className="text-2xl font-bold">Our Mission</h3>
              <p className="mt-4 leading-8 text-white/75">
                To make valuable digital resources easier to discover
                and access, helping people learn, create, and grow
                at their own pace.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What We Offer */}
      <section className="bg-gray-50 px-6 py-20 dark:bg-gray-900/50">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[#d18e73]">
              What We Offer
            </span>
            <h2 className="mt-4 text-3xl font-bold md:text-4xl">
              Everything Digital, In One Place
            </h2>
            <p className="mt-4 text-gray-600 dark:text-gray-400">
              Discover resources designed to support your learning
              and productivity journey.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {categories.map((item) => {
              const Icon = item.icon;

              return (
                <Link
                  key={item.title}
                  to={item.link}
                  className="group rounded-2xl border border-gray-200 bg-white p-8 transition hover:-translate-y-1 hover:border-[#edaa90] hover:shadow-xl dark:border-gray-800 dark:bg-gray-900"
                >
                  <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-[#00382e] text-[#edaa90]">
                    <Icon size={27} />
                  </div>

                  <h3 className="text-xl font-bold">{item.title}</h3>
                  <p className="mt-3 leading-7 text-gray-600 dark:text-gray-400">
                    {item.description}
                  </p>

                  <span className="mt-6 inline-flex items-center gap-2 font-semibold text-[#c17b60]">
                    Explore <ArrowRight size={17} />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="px-6 py-20 md:py-28">
        <div className="mx-auto max-w-6xl">
          <div className="mb-14 text-center">
            <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[#d18e73]">
              Why GTStore
            </span>
            <h2 className="mt-4 text-3xl font-bold md:text-4xl">
              What We Believe In
            </h2>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((item) => {
              const Icon = item.icon;

              return (
                <div key={item.title} className="text-center">
                  <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#f8eee9] text-[#00382e] dark:bg-gray-800 dark:text-[#edaa90]">
                    <Icon size={29} />
                  </div>

                  <h3 className="text-lg font-bold">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-gray-600 dark:text-gray-400">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 pb-20">
        <div className="mx-auto max-w-6xl rounded-3xl bg-[#00382e] px-7 py-16 text-center text-white md:py-20">
          <Users size={38} className="mx-auto mb-5 text-[#edaa90]" />

          <h2 className="text-3xl font-bold md:text-4xl">
            Ready to Explore GTStore?
          </h2>

          <p className="mx-auto mt-5 max-w-xl leading-7 text-white/70">
            Discover digital products that can help you learn,
            improve your skills, and work smarter.
          </p>

          <Link
            to="/ebooks"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#edaa90] px-7 py-3.5 font-semibold text-[#00382e] transition hover:bg-white"
          >
            Start Exploring <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}

export default About;
