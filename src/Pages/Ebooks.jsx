
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  SlidersHorizontal,
  BookOpen,
  ArrowRight,
} from "lucide-react";

const API_URL = "https://gtstore-api.yusufshaikh00071.workers.dev";

const Ebooks = () => {
  const [ebooks, setEbooks] = useState([]);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("featured");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch eBooks from Cloudflare D1
  const fetchEbooks = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(`${API_URL}/api/products`);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to load eBooks");
      }

      // Only published eBooks
      const publishedEbooks = (data.products || []).filter(
        (product) =>
          product.category === "ebook" &&
          product.status === "published"
      );

      setEbooks(publishedEbooks);
    } catch (err) {
      console.error("eBooks fetch error:", err);
      setError(err.message || "Unable to load eBooks.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEbooks();
  }, []);

  // Search and sorting
  const filteredEbooks = useMemo(() => {
    const filtered = ebooks.filter((book) => {
      const searchText = search.toLowerCase();

      return (
        (book.title || "").toLowerCase().includes(searchText) ||
        (book.description || "").toLowerCase().includes(searchText) ||
        (book.author || "").toLowerCase().includes(searchText)
      );
    });

    return [...filtered].sort((a, b) => {
      if (sort === "low") {
        return Number(a.sellingPrice) - Number(b.sellingPrice);
      }

      if (sort === "high") {
        return Number(b.sellingPrice) - Number(a.sellingPrice);
      }

      if (sort === "newest") {
        return new Date(b.createdAt) - new Date(a.createdAt);
      }

      return 0;
    });
  }, [ebooks, search, sort]);

  return (
    <main className="min-h-screen bg-white text-gray-900 transition-colors dark:bg-gray-950 dark:text-white">

      {/* Hero */}
      <section className="bg-[#F8F7F4] px-6 py-16 dark:bg-gray-900">
        <div className="mx-auto max-w-7xl text-center">

          <span className="text-sm font-semibold uppercase tracking-widest text-[#EDAA90]">
            GTStore Digital Library
          </span>

          <h1 className="mt-4 text-4xl font-extrabold text-[#00382E] dark:text-white sm:text-5xl">
            Explore Our eBooks
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-gray-600 dark:text-gray-400">
            Discover knowledge, learn new skills and achieve
            more with our premium digital books.
          </p>

          {/* Search */}
          <div className="mx-auto mt-8 flex max-w-2xl items-center gap-3 rounded-xl border border-gray-200 bg-white px-4 py-3 shadow-sm dark:border-gray-700 dark:bg-gray-800">
            <Search className="shrink-0 text-gray-400" size={21} />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search your favourite eBooks..."
              className="w-full bg-transparent text-sm text-gray-900 outline-none placeholder:text-gray-400 dark:text-white"
            />
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="mx-auto max-w-7xl px-6 py-14">

        {/* Heading */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-[#00382E] dark:text-white">
              All eBooks
            </h2>

            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              {loading ? "Loading..." : `${filteredEbooks.length} products available`}
            </p>
          </div>

          {/* Sorting */}
          <div className="flex items-center gap-2 rounded-lg border border-gray-200 px-3 py-2 dark:border-gray-700">
            <SlidersHorizontal size={17} />

            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="bg-transparent text-sm outline-none dark:text-white dark:[color-scheme:dark]"
            >
              <option value="featured">Featured</option>
              <option value="newest">Newest</option>
              <option value="low">Price: Low to High</option>
              <option value="high">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Loading */}
        {loading && (
          <div className="grid grid-cols-2 gap-5 py-10 sm:grid-cols-3 lg:grid-cols-4">
            {[1, 2, 3, 4].map((item) => (
              <div
                key={item}
                className="animate-pulse overflow-hidden rounded-xl border border-gray-200 dark:border-gray-800"
              >
                <div className="aspect-[3/4] bg-gray-200 dark:bg-gray-800" />
                <div className="space-y-3 p-4">
                  <div className="h-3 w-1/3 rounded bg-gray-200 dark:bg-gray-800" />
                  <div className="h-4 w-3/4 rounded bg-gray-200 dark:bg-gray-800" />
                  <div className="h-3 w-full rounded bg-gray-200 dark:bg-gray-800" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="py-16 text-center">
            <p className="text-sm text-red-500">{error}</p>

            <button
              onClick={fetchEbooks}
              className="mt-5 rounded-lg bg-[#00382E] px-5 py-3 text-sm font-semibold text-white"
            >
              Try Again
            </button>
          </div>
        )}

        {/* eBook Grid */}
        {!loading && !error && (
          <div className="mt-8 grid grid-cols-2 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

            {filteredEbooks.map((book) => (
              <div
                key={book.id}
                className="group overflow-hidden rounded-xl border border-gray-200 bg-white transition hover:-translate-y-1 hover:shadow-xl dark:border-gray-800 dark:bg-gray-900"
              >
                {/* Cover */}
                <Link to={`/ebooks/${book.id}`}>
                  <div className="relative overflow-hidden bg-gray-100 dark:bg-gray-800">
                    <img
                      src={
                        book.coverImage ||
                        "https://placehold.co/400x520/00382e/ffffff?text=GTStore+eBook"
                      }
                      alt={book.title}
                      loading="lazy"
                      className="aspect-[3/4] w-full object-cover transition duration-500 group-hover:scale-105"
                    />

                    <span className="absolute left-3 top-3 rounded-md bg-[#EDAA90] px-2 py-1 text-xs font-bold text-[#00382E]">
                      eBook
                    </span>
                  </div>
                </Link>

                {/* Details */}
                <div className="p-4">

                  {book.author && (
                    <p className="text-xs font-medium text-[#EDAA90]">
                      By {book.author}
                    </p>
                  )}

                  <Link to={`/ebooks/${book.id}`}>
                    <h3 className="mt-2 line-clamp-1 text-base font-bold text-[#00382E] hover:text-[#EDAA90] dark:text-white">
                      {book.title}
                    </h3>
                  </Link>

                  <p className="mt-2 line-clamp-2 text-xs leading-5 text-gray-500 dark:text-gray-400">
                    {book.description}
                  </p>

                  {/* Price */}
                  <div className="mt-4 flex items-center gap-2">
                    <span className="text-lg font-bold text-[#00382E] dark:text-white">
                      ₹{Number(book.sellingPrice).toLocaleString("en-IN")}
                    </span>

                    {Number(book.regularPrice) > Number(book.sellingPrice) && (
                      <span className="text-sm text-gray-400 line-through">
                        ₹{Number(book.regularPrice).toLocaleString("en-IN")}
                      </span>
                    )}
                  </div>

                  {/* Button */}
                  <Link
                    to={`/ebooks/${book.id}`}
                    className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-[#00382E] px-3 py-3 text-sm font-semibold text-white transition hover:bg-[#EDAA90] hover:text-[#00382E]"
                  >
                    View Details
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            ))}

          </div>
        )}

        {/* Empty State */}
        {!loading && !error && filteredEbooks.length === 0 && (
          <div className="py-20 text-center">
            <BookOpen size={45} className="mx-auto text-gray-400" />

            <h3 className="mt-4 text-xl font-bold dark:text-white">
              No eBooks Found
            </h3>

            <p className="mt-2 text-sm text-gray-500">
              {search
                ? "Try another search."
                : "New eBooks will appear here once published."}
            </p>

            {search && (
              <button
                onClick={() => setSearch("")}
                className="mt-5 font-semibold text-[#00382E] dark:text-[#EDAA90]"
              >
                Clear Search
              </button>
            )}
          </div>
        )}

      </section>
    </main>
  );
};

export default Ebooks;
