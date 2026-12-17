
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  BookOpen,
  GraduationCap,
  FileText,
  Zap,
} from "lucide-react";

const API_URL = "https://gtstore-api.yusufshaikh00071.workers.dev";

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
  const [ebooks, setEbooks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEbooks = async () => {
      try {
        const response = await fetch(`${API_URL}/api/products`);

        if (!response.ok) {
          throw new Error("Failed to fetch products");
        }

        const data = await response.json();

        const publishedEbooks = (data.products || []).filter(
          (product) =>
            product.category?.toLowerCase() === "ebook" &&
            product.status === "published"
        );

        setEbooks(publishedEbooks.slice(0, 4));
      } catch (error) {
        console.error("Homepage eBooks error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchEbooks();
  }, []);

  return (
    <main className="min-h-screen w-full overflow-hidden bg-white text-gray-900 transition-colors duration-300 dark:bg-gray-950 dark:text-white">

      {/* HERO SECTION */}
      <section className="bg-[#F8F7F4] px-4 py-12 dark:bg-gray-900 sm:px-6 sm:py-16 md:py-20 lg:py-24">
        <div className="mx-auto grid w-full max-w-7xl items-center gap-10 md:grid-cols-2 md:gap-8 lg:gap-16">

          {/* Hero Content */}
          <div className="min-w-0 text-center md:text-left">

            <span className="inline-flex items-center gap-2 rounded-full bg-[#EDAA90]/20 px-3 py-2 text-xs font-semibold text-[#00382E] dark:text-[#EDAA90] sm:px-4 sm:text-sm">
              <Zap size={15} />
              Your Digital Marketplace
            </span>

            <h1 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-[#00382E] dark:text-white sm:text-4xl md:text-4xl lg:text-5xl xl:text-6xl">
              Discover Digital Products.
              <span className="block text-[#EDAA90]">
                Grow Your Knowledge.
              </span>
            </h1>

            <p className="mx-auto mt-5 max-w-lg text-sm leading-6 text-gray-600 dark:text-gray-300 sm:text-base sm:leading-7 md:mx-0">
              Explore premium eBooks, online courses and creative
              templates designed to help you learn, grow and succeed.
            </p>

            {/* Hero Buttons */}
            <div className="mt-7 flex flex-col justify-center gap-3 min-[420px]:flex-row md:justify-start">

              <Link
                to="/ebooks"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#00382E] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#EDAA90] hover:text-[#00382E] sm:px-7"
              >
                Explore Products
                <ArrowRight size={18} />
              </Link>

              <Link
                to="/about"
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-[#00382E] px-6 py-3 text-sm font-semibold text-[#00382E] transition hover:bg-[#00382E] hover:text-white dark:border-white dark:text-white dark:hover:bg-white dark:hover:text-gray-900 sm:px-7"
              >
                Learn More
              </Link>

            </div>
          </div>

          {/* Hero Visual */}
          <div className="mx-auto flex w-full max-w-sm items-center justify-center md:max-w-md">
            <div className="flex aspect-square w-full items-center justify-center rounded-2xl bg-[#00382E] p-6 sm:rounded-3xl sm:p-10">

              <div className="text-center">
                <BookOpen
                  size={70}
                  strokeWidth={1}
                  className="mx-auto text-[#EDAA90] sm:size-24 lg:size-28"
                />

                <h2 className="mt-5 text-xl font-bold text-white sm:text-2xl md:text-3xl">
                  Learn Something New
                </h2>

                <p className="mt-2 text-xs text-gray-300 sm:text-sm">
                  Knowledge at your fingertips.
                </p>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* FEATURED EBOOKS */}
      <section className="bg-white px-4 py-14 dark:bg-gray-950 sm:px-6 sm:py-16 md:py-20">
        <div className="mx-auto w-full max-w-7xl">

          {/* Section Heading */}
          <div className="flex flex-col gap-4 min-[480px]:flex-row min-[480px]:items-end min-[480px]:justify-between">

            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#EDAA90] sm:text-sm">
                Our Collection
              </p>

              <h2 className="mt-2 text-2xl font-bold text-[#00382E] dark:text-white sm:text-3xl md:text-4xl">
                Featured eBooks
              </h2>

              <p className="mt-2 text-xs text-gray-500 dark:text-gray-400 sm:text-sm">
                Explore our latest digital books and guides.
              </p>
            </div>

            <Link
              to="/ebooks"
              className="inline-flex items-center gap-2 self-start text-xs font-semibold text-[#00382E] hover:text-[#EDAA90] dark:text-[#EDAA90] sm:self-auto sm:text-sm"
            >
              View All eBooks
              <ArrowRight size={16} />
            </Link>

          </div>

          {/* Loading Skeleton */}
          {loading && (
            <div className="mt-8 grid grid-cols-2 gap-3 min-[480px]:gap-5 lg:grid-cols-4">
              {[1, 2, 3, 4].map((item) => (
                <div
                  key={item}
                  className="animate-pulse overflow-hidden rounded-xl border border-gray-200 dark:border-gray-800"
                >
                  <div className="aspect-[3/4] bg-gray-200 dark:bg-gray-800" />

                  <div className="space-y-3 p-3 sm:p-4">
                    <div className="h-3 w-1/3 rounded bg-gray-200 dark:bg-gray-800" />
                    <div className="h-4 w-3/4 rounded bg-gray-200 dark:bg-gray-800" />
                    <div className="h-4 w-1/2 rounded bg-gray-200 dark:bg-gray-800" />
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* eBook Cards */}
          {!loading && ebooks.length > 0 && (
            <div className="mt-8 grid grid-cols-2 gap-3 min-[480px]:gap-5 md:grid-cols-3 lg:grid-cols-4">

              {ebooks.map((book) => {
                const price = Number(book.sellingPrice || 0);
                const oldPrice = Number(book.regularPrice || 0);

                return (
                  <article
                    key={book.id}
                    className="group min-w-0 overflow-hidden rounded-xl border border-gray-200 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl dark:border-gray-800 dark:bg-gray-900"
                  >

                    {/* Cover */}
                    <Link
                      to={`/ebooks/${book.id}`}
                      className="block overflow-hidden bg-gray-100 dark:bg-gray-800"
                    >
                      <div className="relative">
                        <img
                          src={
                            book.coverImage ||
                            "https://placehold.co/400x520/00382e/ffffff?text=GTStore"
                          }
                          alt={book.title}
                          loading="lazy"
                          className="aspect-[3/4] w-full object-cover transition duration-500 group-hover:scale-105"
                        />

                        <span className="absolute left-2 top-2 rounded-md bg-[#EDAA90] px-2 py-1 text-[10px] font-bold text-[#00382E] sm:left-3 sm:top-3 sm:text-xs">
                          eBook
                        </span>
                      </div>
                    </Link>

                    {/* Details */}
                    <div className="p-2.5 sm:p-4">

                      <p className="truncate text-[10px] font-medium text-[#EDAA90] sm:text-xs">
                        {book.author || "GTStore"}
                      </p>

                      <Link to={`/ebooks/${book.id}`}>
                        <h3 className="mt-1.5 line-clamp-2 min-h-10 text-xs font-bold text-[#00382E] hover:text-[#EDAA90] dark:text-white sm:mt-2 sm:text-base">
                          {book.title}
                        </h3>
                      </Link>

                      <p className="mt-2 line-clamp-2 hidden text-xs leading-5 text-gray-500 dark:text-gray-400 min-[480px]:block">
                        {book.description}
                      </p>

                      {/* Price */}
                      <div className="mt-3 flex flex-wrap items-center gap-1.5 sm:gap-2">
                        <span className="text-sm font-bold text-[#00382E] dark:text-white sm:text-lg">
                          ₹{price.toLocaleString("en-IN")}
                        </span>

                        {oldPrice > price && (
                          <span className="text-[10px] text-gray-400 line-through sm:text-sm">
                            ₹{oldPrice.toLocaleString("en-IN")}
                          </span>
                        )}
                      </div>

                      {/* View Details */}
                      <Link
                        to={`/ebooks/${book.id}`}
                        className="mt-3 flex min-h-10 w-full items-center justify-center gap-1 rounded-lg bg-[#00382E] px-2 py-2 text-[11px] font-semibold text-white transition hover:bg-[#EDAA90] hover:text-[#00382E] sm:mt-4 sm:gap-2 sm:py-3 sm:text-sm"
                      >
                        View Details
                        <ArrowRight size={14} />
                      </Link>

                    </div>
                  </article>
                );
              })}

            </div>
          )}

          {/* Empty State */}
          {!loading && ebooks.length === 0 && (
            <div className="mt-8 rounded-2xl border border-dashed border-gray-300 px-4 py-12 text-center dark:border-gray-700 sm:py-16">
              <BookOpen size={38} className="mx-auto text-gray-400" />

              <h3 className="mt-4 text-base font-bold text-[#00382E] dark:text-white sm:text-lg">
                New eBooks Coming Soon
              </h3>

              <p className="mx-auto mt-2 max-w-sm text-xs text-gray-500 dark:text-gray-400 sm:text-sm">
                We are preparing some amazing digital books for you.
              </p>
            </div>
          )}

        </div>
      </section>

      {/* CATEGORIES */}
      <section className="bg-[#F8F7F4] px-4 py-14 dark:bg-gray-900 sm:px-6 sm:py-16 md:py-20">
        <div className="mx-auto w-full max-w-7xl">

          <div className="mx-auto mb-9 max-w-xl text-center sm:mb-10">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#EDAA90] sm:text-sm">
              Explore Categories
            </p>

            <h2 className="mt-3 text-2xl font-bold text-[#00382E] dark:text-white sm:text-3xl md:text-4xl">
              Everything You Need
            </h2>

            <p className="mt-3 text-xs text-gray-500 dark:text-gray-400 sm:text-sm">
              Find the right digital resources for your journey.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-6">

            {categories.map((category) => {
              const Icon = category.icon;

              return (
                <Link
                  to={category.link}
                  key={category.title}
                  className="group rounded-2xl border border-gray-200 bg-white p-5 transition duration-300 hover:-translate-y-1 hover:border-[#EDAA90] hover:shadow-lg dark:border-gray-700 dark:bg-gray-950 dark:hover:bg-gray-800 sm:p-7 md:p-8"
                >

                  <div className="flex size-12 items-center justify-center rounded-xl bg-[#EDAA90]/20 text-[#00382E] dark:text-[#EDAA90] sm:size-14">
                    <Icon size={25} />
                  </div>

                  <h3 className="mt-4 text-lg font-bold text-[#00382E] dark:text-white sm:mt-6 sm:text-xl">
                    {category.title}
                  </h3>

                  <p className="mt-2 text-xs text-gray-500 dark:text-gray-400 sm:text-sm">
                    {category.description}
                  </p>

                  <div className="mt-5 flex items-center gap-2 text-xs font-semibold text-[#00382E] dark:text-[#EDAA90] sm:mt-6 sm:text-sm">
                    Explore Now

                    <ArrowRight
                      size={16}
                      className="transition group-hover:translate-x-1"
                    />
                  </div>

                </Link>
              );
            })}

          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="bg-white px-4 pb-14 pt-2 dark:bg-gray-950 sm:px-6 sm:pb-20">
        <div className="mx-auto max-w-7xl rounded-2xl bg-[#00382E] px-5 py-10 text-center sm:rounded-3xl sm:px-10 sm:py-14 md:px-12">

          <h2 className="text-2xl font-bold text-white sm:text-3xl md:text-4xl">
            Ready to Start Learning?
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-xs leading-6 text-gray-300 sm:text-sm">
            Discover useful digital products and take the next step
            towards your goals.
          </p>

          <Link
            to="/ebooks"
            className="mt-7 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#EDAA90] px-6 py-3 text-sm font-semibold text-[#00382E] transition hover:bg-white sm:px-7"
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
