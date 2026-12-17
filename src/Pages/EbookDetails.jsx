
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  ShoppingCart,
  ArrowLeft,
  CheckCircle,
  BookOpen,
  Download,
  ShieldCheck,
  Zap,
  Eye,
} from "lucide-react";

const API_URL = "https://gtstore-api.yusufshaikh00071.workers.dev";

const EbookDetails = () => {
  const { id } = useParams();

  const [ebook, setEbook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch single eBook from Cloudflare D1
  const fetchEbook = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        `${API_URL}/api/products/${encodeURIComponent(id)}`
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to load eBook");
      }

      const product = data.product;

      if (
        !product ||
        product.category !== "ebook" ||
        product.status !== "published"
      ) {
        throw new Error("eBook not found");
      }

      setEbook(product);
    } catch (err) {
      console.error("eBook details error:", err);
      setError(err.message || "Unable to load product.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEbook();
  }, [id]);

  // Loading State
  if (loading) {
    return (
      <main className="flex min-h-[60vh] items-center justify-center bg-white dark:bg-gray-950">
        <div className="text-center">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-gray-200 border-t-[#00382E]" />

          <p className="mt-4 text-sm text-gray-500">
            Loading eBook details...
          </p>
        </div>
      </main>
    );
  }

  // Error / Not Found
  if (error || !ebook) {
    return (
      <main className="flex min-h-[60vh] flex-col items-center justify-center bg-white px-6 text-center dark:bg-gray-950">
        <BookOpen size={55} className="text-gray-400" />

        <h2 className="mt-5 text-2xl font-bold dark:text-white">
          eBook Not Found
        </h2>

        <p className="mt-2 text-sm text-gray-500">
          {error || "This eBook is unavailable or has been unpublished."}
        </p>

        <Link
          to="/ebooks"
          className="mt-5 rounded-full bg-[#00382E] px-6 py-3 text-white transition hover:bg-[#EDAA90] hover:text-[#00382E]"
        >
          Back to eBooks
        </Link>
      </main>
    );
  }

  const sellingPrice = Number(ebook.sellingPrice || 0);
  const regularPrice = Number(ebook.regularPrice || 0);

  const hasDiscount = regularPrice > sellingPrice && regularPrice > 0;

  const discount = hasDiscount
    ? Math.round(((regularPrice - sellingPrice) / regularPrice) * 100)
    : 0;

  const buyNowUrl = ebook.buyNowUrl?.trim();

  // Parse actual preview images saved from Admin Dashboard
  const previewPages = (() => {
    try {
      const images =
        typeof ebook.previewImages === "string"
          ? JSON.parse(ebook.previewImages)
          : ebook.previewImages;

      if (!Array.isArray(images)) return [];

      return images
        .filter(
          (image) =>
            typeof image === "string" && image.trim() !== ""
        )
        .slice(0, 4)
        .map((image, index) => ({
          image,
          title: `Demo Page ${index + 1}`,
        }));
    } catch (error) {
      console.error("Preview images parsing error:", error);
      return [];
    }
  })();

  // Product Benefits
  const benefits = [
    "Instant digital product access",
    "Learn at your own pace",
    "Access your purchased eBook",
    "Digital learning resource",
  ];

  return (
    <main className="min-h-screen overflow-hidden bg-white text-gray-900 transition-colors dark:bg-gray-950 dark:text-white">

      {/* Breadcrumb */}
      <div className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 sm:pt-8">
        <Link
          to="/ebooks"
          className="inline-flex items-center gap-2 text-sm text-gray-500 transition hover:text-[#00382E] dark:text-gray-400 dark:hover:text-[#EDAA90]"
        >
          <ArrowLeft size={17} />
          Back to eBooks
        </Link>
      </div>

      {/* Product Details */}
      <section className="mx-auto grid max-w-7xl items-start gap-8 px-4 py-8 sm:px-6 sm:py-12 md:grid-cols-2 md:gap-12">

        {/* Product Image */}
        <div className="mx-auto w-full max-w-md">
          <div className="relative overflow-hidden rounded-2xl bg-gray-100 dark:bg-gray-900">
            <img
              src={
                ebook.coverImage ||
                "https://placehold.co/600x800/00382e/ffffff?text=GTStore+eBook"
              }
              alt={ebook.title}
              className="aspect-[3/4] w-full object-cover"
            />

            {hasDiscount && (
              <span className="absolute left-4 top-4 rounded-full bg-[#EDAA90] px-4 py-2 text-sm font-bold text-[#00382E]">
                {discount}% OFF
              </span>
            )}
          </div>
        </div>

        {/* Product Information */}
        <div>
          <span className="rounded-full bg-[#EDAA90]/20 px-4 py-2 text-xs font-semibold text-[#00382E] dark:text-[#EDAA90]">
            eBook
          </span>

          <h1 className="mt-6 text-3xl font-extrabold text-[#00382E] dark:text-white sm:text-4xl">
            {ebook.title}
          </h1>

          {ebook.author && (
            <p className="mt-3 text-sm text-gray-500 dark:text-gray-400">
              By <span className="font-semibold">{ebook.author}</span>
            </p>
          )}

          {/* Description */}
          <p className="mt-6 leading-7 text-gray-600 dark:text-gray-300">
            {ebook.description}
          </p>

          {/* Price */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <span className="text-3xl font-extrabold text-[#00382E] dark:text-white">
              ₹{sellingPrice.toLocaleString("en-IN")}
            </span>

            {hasDiscount && (
              <>
                <span className="text-lg text-gray-400 line-through">
                  ₹{regularPrice.toLocaleString("en-IN")}
                </span>

                <span className="rounded-md bg-green-100 px-2 py-1 text-xs font-semibold text-green-700 dark:bg-green-900/40 dark:text-green-400">
                  Save {discount}%
                </span>
              </>
            )}
          </div>

          {/* Product Information */}
          <div className="mt-7 grid grid-cols-2 gap-4 rounded-xl border border-gray-200 p-5 dark:border-gray-700">
            <div>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Format
              </p>

              <p className="mt-1 font-semibold">
                {ebook.format || "Digital eBook"}
              </p>
            </div>

            <div>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Pages
              </p>

              <p className="mt-1 font-semibold">
                {ebook.pages || "Not specified"}
              </p>
            </div>

            <div>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Author
              </p>

              <p className="mt-1 font-semibold">
                {ebook.author || "GTStore"}
              </p>
            </div>

            <div>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Delivery
              </p>

              <p className="mt-1 font-semibold">
                Digital Download
              </p>
            </div>
          </div>

          {/* Purchase Button */}
          <div className="mt-7">
            {buyNowUrl ? (
              <a
                href={buyNowUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#00382E] px-7 py-4 font-bold text-white transition hover:bg-[#EDAA90] hover:text-[#00382E]"
              >
                <ShoppingCart size={19} />
                Buy Now - ₹{sellingPrice.toLocaleString("en-IN")}
              </a>
            ) : (
              <button
                disabled
                className="flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-full bg-gray-400 px-7 py-4 font-bold text-white"
              >
                Purchase Link Unavailable
              </button>
            )}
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

      {/* eBook Preview Pages */}
      {previewPages.length > 0 && (
        <section className="bg-[#F8F7F4] px-4 py-14 dark:bg-gray-900 sm:px-6 sm:py-16">
          <div className="mx-auto max-w-7xl">

            {/* Preview Heading */}
            <div className="text-center">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#EDAA90]/20 px-4 py-2 text-xs font-semibold text-[#00382E] dark:text-[#EDAA90]">
                <Eye size={15} />
                FREE PREVIEW
              </span>

              <h2 className="mt-4 text-2xl font-bold text-[#00382E] dark:text-white sm:text-3xl">
                Take a Look Inside
              </h2>

              <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-gray-500 dark:text-gray-400">
                Preview sample pages from this eBook before making your purchase.
              </p>
            </div>

            {/* Preview Images */}
            <div className="mt-9 grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
              {previewPages.map((page, index) => (
                <a
                  key={index}
                  href={page.image}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group overflow-hidden rounded-xl border border-gray-200 bg-white p-2 shadow-sm transition hover:-translate-y-1 hover:shadow-lg dark:border-gray-700 dark:bg-gray-800"
                >
                  <div className="overflow-hidden rounded-lg bg-gray-100 dark:bg-gray-700">
                    <img
                      src={page.image}
                      alt={page.title}
                      loading="lazy"
                      className="aspect-[3/4] w-full object-cover transition duration-300 group-hover:scale-105"
                    />
                  </div>

                  <div className="flex items-center justify-between gap-2 px-2 py-3">
                    <span className="text-xs font-semibold text-gray-700 dark:text-gray-200 sm:text-sm">
                      {page.title}
                    </span>

                    <Eye
                      size={16}
                      className="shrink-0 text-[#00382E] dark:text-[#EDAA90]"
                    />
                  </div>
                </a>
              ))}
            </div>

            <p className="mt-6 text-center text-xs text-gray-400">
              Preview only. Purchase the eBook to access the complete content.
            </p>
          </div>
        </section>
      )}

      {/* Benefits */}
      <section className="bg-white px-4 py-14 dark:bg-gray-950 sm:px-6 sm:py-16">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-2xl font-bold text-[#00382E] dark:text-white">
            What You'll Get
          </h2>

          <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
            Benefits of purchasing this digital eBook.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="flex items-center gap-3 rounded-xl border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-800"
              >
                <CheckCircle
                  size={20}
                  className="shrink-0 text-[#00382E] dark:text-[#EDAA90]"
                />

                <span className="text-sm font-medium">
                  {benefit}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="px-4 py-14 text-center sm:px-6 sm:py-16">
        <h2 className="text-2xl font-bold text-[#00382E] dark:text-white">
          Start Learning Today
        </h2>

        <p className="mt-3 text-sm text-gray-500 dark:text-gray-400">
          Get your eBook and start exploring new knowledge.
        </p>

        {buyNowUrl && (
          <a
            href={buyNowUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex rounded-full bg-[#00382E] px-8 py-3 font-semibold text-white transition hover:bg-[#EDAA90] hover:text-[#00382E]"
          >
            Get This eBook
          </a>
        )}
      </section>
    </main>
  );
};

export default EbookDetails;
