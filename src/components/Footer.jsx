
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="border-t border-gray-200 bg-white px-6 py-6 text-gray-900 transition-colors duration-300 dark:border-gray-700 dark:bg-gray-900 dark:text-white">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 sm:flex-row">

        {/* Logo */}
        <Link
          to="/"
          className="text-xl font-bold text-[#00382E] dark:text-white"
        >
          GT<span className="text-[#EDAA90]">Store.</span>
        </Link>

        {/* Copyright */}
        <p className="text-sm text-gray-500 dark:text-gray-400">
          © {new Date().getFullYear()} GTStore. All rights reserved.
        </p>

        {/* Footer Links */}
        <div className="flex gap-5 text-sm text-gray-500 dark:text-gray-400">
          <Link
            to="/privacy-policy"
            className="transition hover:text-[#00382E] dark:hover:text-[#EDAA90]"
          >
            Privacy
          </Link>

          <Link
            to="/terms"
            className="transition hover:text-[#00382E] dark:hover:text-[#EDAA90]"
          >
            Terms
          </Link>

          <Link
            to="/contact"
            className="transition hover:text-[#00382E] dark:hover:text-[#EDAA90]"
          >
            Contact
          </Link>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
