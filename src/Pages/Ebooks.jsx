
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  SlidersHorizontal,
  BookOpen,
  ShoppingCart,
  ArrowRight,
  Star,
} from "lucide-react";

const ebooks = [
  {
    id: 1,
    title: "The Art of Business",
    category: "Business",
    description: "Learn business strategies and build your own brand.",
    price: 299,
    oldPrice: 499,
    rating: 4.8,
    image: "https://placehold.co/400x520/00382e/ffffff?text=Business+Mastery",
  },
  {
    id: 2,
    title: "Personal Finance Guide",
    category: "Finance",
    description: "Understand money management and financial planning.",
    price: 199,
    oldPrice: 349,
    rating: 4.7,
    image: "https://placehold.co/400x520/172554/ffffff?text=Finance+Guide",
  },
  {
    id: 3,
    title: "Mastering Productivity",
    category: "Self Improvement",
    description: "Improve focus, productivity and daily habits.",
    price: 249,
    oldPrice: 399,
    rating: 4.9,
    image: "https://placehold.co/400x520/7c2d12/ffffff?text=Productivity",
  },
  {
    id: 4,
    title: "Digital Marketing Blueprint",
    category: "Marketing",
    description: "Learn modern digital marketing techniques.",
    price: 349,
    oldPrice: 599,
    rating: 4.8,
    image: "https://placehold.co/400x520/312e81/ffffff?text=Digital+Marketing",
  },
  {
    id: 5,
    title: "Learn Programming",
    category: "Technology",
    description: "A beginner-friendly guide to programming.",
    price: 299,
    oldPrice: 449,
    rating: 4.6,
    image: "https://placehold.co/400x520/164e63/ffffff?text=Programming",
  },
  {
    id: 6,
    title: "Personal Growth",
    category: "Self Improvement",
    description: "Develop confidence and improve yourself.",
    price: 149,
    oldPrice: 249,
    rating: 4.7,
    image: "https://placehold.co/400x520/713f12/ffffff?text=Personal+Growth",
  },
];

const categories = [
  "All",
  "Business",
  "Finance",
  "Technology",
  "Marketing",
  "Self Improvement",
];

const Ebooks = () => {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [sort, setSort] = useState("featured");

  const filteredEbooks = ebooks
    .filter((book) => {
      const matchesSearch =
        book.title.toLowerCase().includes(search.toLowerCase());

      const matchesCategory =
        activeCategory === "All" ||
        book.category === activeCategory;

      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      if (sort === "low") return a.price - b.price;
      if (sort === "high") return b.price - a.price;
      if (sort === "rating") return b.rating - a.rating;
      return a.id - b.id;
    });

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
              {filteredEbooks.length} products available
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
              <option value="low">Price: Low to High</option>
              <option value="high">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </div>

        {/* Categories */}
        <div className="mt-8 flex gap-3 overflow-x-auto pb-3">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`shrink-0 rounded-full px-5 py-2.5 text-sm font-medium transition ${
                activeCategory === category
                  ? "bg-[#00382E] text-white"
                  : "border border-gray-200 text-gray-600 hover:border-[#00382E] dark:border-gray-700 dark:text-gray-300"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* eBook Grid */}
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
                    src={book.image}
                    alt={book.title}
                    className="aspect-[3/4] w-full object-cover transition duration-500 group-hover:scale-105"
                  />

                  <span className="absolute left-3 top-3 rounded-md bg-[#EDAA90] px-2 py-1 text-xs font-bold text-[#00382E]">
                    eBook
                  </span>
                </div>
              </Link>

              {/* Details */}
              <div className="p-4">

                <p className="text-xs font-medium text-[#EDAA90]">
                  {book.category}
                </p>

                <Link to={`/ebooks/${book.id}`}>
                  <h3 className="mt-2 line-clamp-1 text-base font-bold text-[#00382E] hover:text-[#EDAA90] dark:text-white">
                    {book.title}
                  </h3>
                </Link>

                <p className="mt-2 line-clamp-2 text-xs leading-5 text-gray-500 dark:text-gray-400">
                  {book.description}
                </p>

                <div className="mt-3 flex items-center gap-1 text-xs text-amber-500">
                  <Star size={14} fill="currentColor" />
                  {book.rating}
                </div>

                {/* Price */}
                <div className="mt-3 flex items-center gap-2">
                  <span className="text-lg font-bold text-[#00382E] dark:text-white">
                    ₹{book.price}
                  </span>

                  <span className="text-sm text-gray-400 line-through">
                    ₹{book.oldPrice}
                  </span>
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

        {/* Empty State */}
        {filteredEbooks.length === 0 && (
          <div className="py-20 text-center">
            <BookOpen size={45} className="mx-auto text-gray-400" />

            <h3 className="mt-4 text-xl font-bold dark:text-white">
              No eBooks Found
            </h3>

            <p className="mt-2 text-sm text-gray-500">
              Try another search or category.
            </p>

            <button
              onClick={() => {
                setSearch("");
                setActiveCategory("All");
              }}
              className="mt-5 font-semibold text-[#00382E] dark:text-[#EDAA90]"
            >
              Clear Filters
            </button>
          </div>
        )}

      </section>
    </main>
  );
};

export default Ebooks;
