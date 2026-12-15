
import { Link } from "react-router-dom";
import {
  GraduationCap,
  BookOpen,
  Sparkles,
  ArrowRight,
  Bell,
} from "lucide-react";

const Courses = () => {
  return (
    <main className="flex min-h-[75vh] items-center justify-center bg-[#F8F7F4] px-6 py-16 transition-colors duration-300 dark:bg-gray-950">

      <div className="mx-auto w-full max-w-2xl text-center">

        {/* Icon */}
        <div className="mx-auto flex size-24 items-center justify-center rounded-3xl bg-[#00382E] text-[#EDAA90] shadow-lg">
          <GraduationCap size={48} strokeWidth={1.5} />
        </div>

        {/* Badge */}
        <div className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#EDAA90]/20 px-5 py-2 text-sm font-semibold text-[#00382E] dark:text-[#EDAA90]">
          <Sparkles size={16} />
          Something Exciting Is Coming
        </div>

        {/* Heading */}
        <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-[#00382E] dark:text-white sm:text-6xl">
          Courses Are
          <span className="block text-[#EDAA90]">
            Coming Soon!
          </span>
        </h1>

        {/* Description */}
        <p className="mx-auto mt-6 max-w-lg text-base leading-7 text-gray-600 dark:text-gray-400">
          We're working on something amazing! Get ready to explore
          premium online courses designed to help you learn new skills
          and grow faster.
        </p>

        {/* Features */}
        <div className="mt-10 grid grid-cols-2 gap-4">
          <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-900">
            <BookOpen className="mx-auto text-[#00382E] dark:text-[#EDAA90]" size={28} />
            <h3 className="mt-3 font-semibold dark:text-white">
              Expert Content
            </h3>
            <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
              Quality learning resources
            </p>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-900">
            <GraduationCap className="mx-auto text-[#00382E] dark:text-[#EDAA90]" size={28} />
            <h3 className="mt-3 font-semibold dark:text-white">
              Learn Anytime
            </h3>
            <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
              Learn at your own pace
            </p>
          </div>
        </div>

        {/* Buttons */}
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Link
            to="/ebooks"
            className="inline-flex items-center gap-2 rounded-full bg-[#00382E] px-7 py-3.5 font-semibold text-white transition hover:bg-[#EDAA90] hover:text-[#00382E]"
          >
            Explore eBooks
            <ArrowRight size={18} />
          </Link>

          <Link
            to="/"
            className="rounded-full border border-[#00382E] px-7 py-3.5 font-semibold text-[#00382E] transition hover:bg-[#00382E] hover:text-white dark:border-gray-600 dark:text-white"
          >
            Back to Home
          </Link>
        </div>

        <p className="mt-10 flex items-center justify-center gap-2 text-sm text-gray-400">
          <Bell size={16} />
          Stay tuned for updates!
        </p>

      </div>
    </main>
  );
};

export default Courses;
