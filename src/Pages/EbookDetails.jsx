
import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  ShoppingCart,
  ArrowLeft,
  Star,
  CheckCircle,
  BookOpen,
  Download,
  ShieldCheck,
  Zap,
} from "lucide-react";

// Demo Products
const ebooks = [
  {
    id: 1,
    title: "The Art of Business",
    category: "Business",
    description:
      "Learn powerful business strategies, build your brand, understand customers and grow your business with practical knowledge.",
    price: 299,
    oldPrice: 499,
    rating: 4.8,
    reviews: 124,
    pages: 120,
    format: "PDF",
    language: "English",
    image: "https://placehold.co/600x800/00382e/ffffff?text=Business+Mastery",
    benefits: [
      "Learn business fundamentals",
      "Build a profitable business",
      "Understand marketing strategies",
      "Practical business tips",
    ],
  },
  {
    id: 2,
    title: "Personal Finance Guide",
    category: "Finance",
    description:
      "Understand money management, savings, budgeting and financial planning with this beginner-friendly guide.",
    price: 199,
    oldPrice: 349,
    rating: 4.7,
    reviews: 98,
    pages: 85,
    format: "PDF",
    language: "English",
    image: "https://placehold.co/600x800/172554/ffffff?text=Finance+Guide",
    benefits: [
      "Understand personal finance",
      "Learn budgeting techniques",
      "Build saving habits",
      "Plan your financial goals",
    ],
  },
  {
    id: 3,
    title: "Mastering Productivity",
    category: "Self Improvement",
    description:
      "Improve your focus, build better habits and manage your daily routine with proven productivity techniques.",
    price: 249,
    oldPrice: 399,
    rating: 4.9,
    reviews: 156,
    pages: 100,
    format: "PDF",
    language: "English",
    image: "https://placehold.co/600x800/7c2d12/ffffff?text=Productivity",
    benefits: [
      "Improve daily productivity",
      "Build powerful habits",
      "Manage your time",
      "Improve concentration",
    ],
  },
  {
    id: 4,
    title: "Digital Marketing Blueprint",
    category: "Marketing",
    description:
      "Explore digital marketing strategies, SEO, social media marketing and online growth techniques.",
    price: 349,
    oldPrice: 599,
    rating: 4.8,
    reviews: 112,
    pages: 150,
    format: "PDF",
    language: "English",
    image: "https://placehold.co/600x800/312e81/ffffff?text=Digital+Marketing",
    benefits: [
      "Learn SEO fundamentals",
      "Social media marketing",
      "Content marketing strategies",
      "Understand online growth",
    ],
  },
  {
    id: 5,
    title: "Learn Programming",
    category: "Technology",
    description:
      "Start your programming journey with beginner-friendly lessons and practical coding concepts.",
    price: 299,
    oldPrice: 449,
    rating: 4.6,
    reviews: 87,
    pages: 130,
    format: "PDF",
    language: "English",
    image: "https://placehold.co/600x800/164e63/ffffff?text=Programming",
    benefits: [
      "Understand programming basics",
      "Learn coding fundamentals",
      "Practice problem solving",
      "Build your first projects",
    ],
  },
  {
    id: 6,
    title: "Personal Growth",
    category: "Self Improvement",
    description:
      "Develop confidence, improve your mindset and create positive habits for personal growth.",
    price: 149,
    oldPrice: 249,
    rating: 4.7,
    reviews: 76,
    pages: 75,
    format: "PDF",
    language: "English",
    image: "https://placehold.co/600x800/713f12/ffffff?text=Personal+Growth",
    benefits: [
      "Develop self-confidence",
      "Build positive habits",
      "Improve your mindset",
      "Set personal goals",
    ],
  },
];

const EbookDetails = () => {
  const { id } = useParams();
  const [quantity, setQuantity] = useState(1);

  const ebook = ebooks.find((item) => item.id === Number(id));

  if (!ebook) {
    return (
      <main className="flex min-h-[60vh] flex-col items-center justify-center bg-white px-6 text-center dark:bg-gray-950">
        <BookOpen size={55} className="text-gray-400" />
        <h2 className="mt-5 text-2xl font-bold dark:text-white">
          eBook Not Found
        </h2>
        <Link
          to="/ebooks"
          className="mt-5 rounded-full bg-[#00382E] px-6 py-3 text-white"
        >
          Back to eBooks
        </Link>
      </main>
    );
  }

  const discount = Math.round(
    ((ebook.oldPrice - ebook.price) / ebook.oldPrice) * 100
  );

  return (
    <main className="min-h-screen bg-white text-gray-900 transition-colors dark:bg-gray-950 dark:text-white">

      {/* Breadcrumb */}
      <div className="mx-auto max-w-7xl px-6 pt-8">
        <Link
          to="/ebooks"
          className="inline-flex items-center gap-2 text-sm text-gray-500 transition hover:text-[#00382E] dark:text-gray-400 dark:hover:text-[#EDAA90]"
        >
          <ArrowLeft size={17} />
          Back to eBooks
        </Link>
      </div>

      {/* Product Details */}
      <section className="mx-auto grid max-w-7xl items-start gap-12 px-6 py-12 md:grid-cols-2">

        {/* Product Image */}
        <div className="mx-auto w-full max-w-md">
          <div className="relative overflow-hidden rounded-2xl bg-gray-100 dark:bg-gray-900">
            <img
              src={ebook.image}
              alt={ebook.title}
              className="aspect-[3/4] w-full object-cover"
            />

            <span className="absolute left-4 top-4 rounded-full bg-[#EDAA90] px-4 py-2 text-sm font-bold text-[#00382E]">
              {discount}% OFF
            </span>
          </div>
        </div>

        {/* Product Information */}
        <div>
          <span className="rounded-full bg-[#EDAA90]/20 px-4 py-2 text-xs font-semibold text-[#00382E] dark:text-[#EDAA90]">
            {ebook.category}
          </span>

          <h1 className="mt-6 text-3xl font-extrabold text-[#00382E] dark:text-white sm:text-4xl">
            {ebook.title}
          </h1>

          {/* Rating */}
          <div className="mt-4 flex flex-wrap items-center gap-2 text-sm">
            <div className="flex items-center gap-1 text-amber-500">
              <Star size={17} fill="currentColor" />
              <span className="font-bold">{ebook.rating}</span>
            </div>
            <span className="text-gray-400">
              ({ebook.reviews} reviews)
            </span>
          </div>

          {/* Description */}
          <p className="mt-6 leading-7 text-gray-600 dark:text-gray-300">
            {ebook.description}
          </p>

          {/* Price */}
          <div className="mt-7 flex items-center gap-3">
            <span className="text-3xl font-extrabold text-[#00382E] dark:text-white">
              ₹{ebook.price}
            </span>

            <span className="text-lg text-gray-400 line-through">
              ₹{ebook.oldPrice}
            </span>

            <span className="rounded-md bg-green-100 px-2 py-1 text-xs font-semibold text-green-700 dark:bg-green-900/40 dark:text-green-400">
              Save {discount}%
            </span>
          </div>

          {/* Product Information */}
          <div className="mt-7 grid grid-cols-2 gap-4 rounded-xl border border-gray-200 p-5 dark:border-gray-700">
            <div>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Format
              </p>
              <p className="mt-1 font-semibold">{ebook.format}</p>
            </div>

            <div>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Pages
              </p>
              <p className="mt-1 font-semibold">{ebook.pages}</p>
            </div>

            <div>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Language
              </p>
              <p className="mt-1 font-semibold">{ebook.language}</p>
            </div>

            <div>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Delivery
              </p>
              <p className="mt-1 font-semibold">Digital Download</p>
            </div>
          </div>

        

          {/* Purchase Button */}
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <button
              onClick={() => alert("Checkout integration coming soon!")}
              className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#00382E] px-7 py-4 font-bold text-white transition hover:bg-[#EDAA90] hover:text-[#00382E]"
            >
              <ShoppingCart size={19} />
              Buy Now - ₹{ebook.price * quantity}
            </button>
          </div>

          {/* Trust */}
          <div className="mt-6 flex flex-wrap gap-5 text-xs text-gray-500 dark:text-gray-400">
            <span className="flex items-center gap-2">
              <Download size={16} />
              Instant Download
            </span>
            <span className="flex items-center gap-2">
              <ShieldCheck size={16} />
              Secure Checkout
            </span>
            <span className="flex items-center gap-2">
              <Zap size={16} />
              Digital Product
            </span>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="bg-[#F8F7F4] px-6 py-16 dark:bg-gray-900">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-2xl font-bold text-[#00382E] dark:text-white">
            What You'll Learn
          </h2>

          <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
            Key benefits included in this eBook.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {ebook.benefits.map((benefit, index) => (
              <div
                key={index}
                className="flex items-center gap-3 rounded-xl border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-800"
              >
                <CheckCircle size={20} className="shrink-0 text-[#00382E] dark:text-[#EDAA90]" />
                <span className="text-sm font-medium">{benefit}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="px-6 py-16 text-center">
        <h2 className="text-2xl font-bold text-[#00382E] dark:text-white">
          Start Learning Today
        </h2>

        <p className="mt-3 text-sm text-gray-500 dark:text-gray-400">
          Get your eBook and start exploring new knowledge.
        </p>

        <button
          onClick={() => alert("Checkout integration coming soon!")}
          className="mt-6 rounded-full bg-[#00382E] px-8 py-3 font-semibold text-white transition hover:bg-[#EDAA90] hover:text-[#00382E]"
        >
          Get This eBook
        </button>
      </section>

    </main>
  );
};

export default EbookDetails;
