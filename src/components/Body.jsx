
import { Link } from "react-router-dom";
import {
  ArrowRight,
  BookOpen,
  GraduationCap,
  FileText,
  Zap,
} from "lucide-react";

// s

const categories = [
  {
    title: "eBooks",
    description: "Explore books and digital guides.",
    icon: BookOpen,
    link: "/ebooks",
  },
  {
    title: "Courses",
    description: "Learn new skills at your pace.",
    icon: GraduationCap,
    link: "/courses",
  },
  {
    title: "Templates",
    description: "Ready-to-use creative templates.",
    icon: FileText,
    link: "/templates",
  },
];

const Body = () => {
  return (
    <main className="min-h-screen bg-white text-gray-900 transition-colors duration-300 dark:bg-gray-950 dark:text-white">

      {/* Hero Section */}
      <section className="bg-[#F8F7F4] px-6 py-20 transition-colors duration-300 dark:bg-gray-900 sm:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">

          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-[#EDAA90]/20 px-4 py-2 text-sm font-medium text-[#00382E] dark:text-[#EDAA90]">
              <Zap size={16} />
              Your Digital Marketplace
            </span>

            <h1 className="mt-6 text-4xl font-extrabold leading-tight tracking-tight text-[#00382E] dark:text-white sm:text-5xl lg:text-6xl">
              Discover Digital Products.
              <span className="text-[#EDAA90]">
                {" "}Grow Your Knowledge.
              </span>
            </h1>

            <p className="mt-6 max-w-lg text-base leading-7 text-gray-600 dark:text-gray-300">
              Explore premium eBooks, online courses and creative
              templates designed to help you learn, grow and succeed.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/ebooks"
                className="inline-flex items-center gap-2 rounded-full bg-[#00382E] px-7 py-3.5 font-semibold text-white transition hover:bg-[#EDAA90] hover:text-[#00382E]"
              >
                Explore Products
                <ArrowRight size={18} />
              </Link>

              <Link
                to="/about"
                className="rounded-full border border-[#00382E] px-7 py-3.5 font-semibold text-[#00382E] transition hover:bg-[#00382E] hover:text-white dark:border-white dark:text-white dark:hover:bg-white dark:hover:text-gray-900"
              >
                Learn More
              </Link>
            </div>
          </div>

          {/* Hero Visual */}
          <div className="flex items-center justify-center">
            <div className="flex aspect-square w-full max-w-md items-center justify-center rounded-3xl bg-[#00382E] p-10">
              <div className="text-center">
                <BookOpen
                  size={100}
                  strokeWidth={1}
                  className="mx-auto text-[#EDAA90]"
                />

                <h2 className="mt-6 text-3xl font-bold text-white">
                  Learn Something New
                </h2>

                <p className="mt-3 text-sm text-gray-300">
                  Knowledge at your fingertips.
                </p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Categories Section */}
      <section className="bg-white px-6 py-20 transition-colors duration-300 dark:bg-gray-950">
        <div className="mx-auto max-w-7xl">

          <div className="mb-10 text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-[#EDAA90]">
              Explore Categories
            </p>

            <h2 className="mt-3 text-3xl font-bold text-[#00382E] dark:text-white sm:text-4xl">
              Everything You Need
            </h2>

            <p className="mt-3 text-gray-500 dark:text-gray-400">
              Find the right digital resources for your journey.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((category) => {
              const Icon = category.icon;

              return (
                <Link
                  to={category.link}
                  key={category.title}
                  className="group rounded-2xl border border-gray-200 bg-white p-8 transition duration-300 hover:-translate-y-1 hover:border-[#EDAA90] hover:shadow-lg dark:border-gray-700 dark:bg-gray-900 dark:hover:bg-gray-800"
                >
                  <div className="flex size-14 items-center justify-center rounded-xl bg-[#EDAA90]/20 text-[#00382E] dark:text-[#EDAA90]">
                    <Icon size={28} />
                  </div>

                  <h3 className="mt-6 text-xl font-bold text-[#00382E] dark:text-white">
                    {category.title}
                  </h3>

                  <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                    {category.description}
                  </p>

                  <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-[#00382E] dark:text-[#EDAA90]">
                    Explore Now
                    <ArrowRight
                      size={17}
                      className="transition group-hover:translate-x-1"
                    />
                  </div>
                </Link>
              );
            })}
          </div>

        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-white px-6 pb-20 dark:bg-gray-950">
        <div className="mx-auto max-w-7xl rounded-3xl bg-[#00382E] px-6 py-14 text-center sm:px-12">

          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            Ready to Start Learning?
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-gray-300">
            Discover useful digital products and take the next step
            towards your goals.
          </p>

          <Link
            to="/ebooks"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#EDAA90] px-7 py-3.5 font-semibold text-[#00382E] transition hover:bg-white"
          >
            Browse Collection
            <ArrowRight size={18} />
          </Link>

        </div>
      </section>

    </main>
  );
};

export default Body;
