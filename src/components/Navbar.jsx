import { useState, useEffect } from "react";
import {
  Menu,
  X,
  UserRound,
  ChevronRight,
  Sun,
  Moon,
} from "lucide-react";
import { Link } from "react-router-dom";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "eBooks", path: "/ebooks" },
  { name: "Courses", path: "/courses" },
  { name: "Templates", path: "/templates" },
  { name: "About Us", path: "/about" },
  { name: "Contact", path: "/contact" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const [darkMode, setDarkMode] = useState(
    () => localStorage.getItem("gtstore-theme") === "dark"
  );

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
    localStorage.setItem("gtstore-theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white/95 backdrop-blur-md transition-colors duration-300 dark:border-gray-700 dark:bg-gray-900/95">
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">

        {/* Logo */}
        <Link
          to="/"
          onClick={() => setIsOpen(false)}
          className="shrink-0 text-2xl font-extrabold text-[#00382E] dark:text-white"
        >
          GT<span className="text-[#EDAA90]">Store.</span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className="text-sm font-medium text-gray-600 transition hover:text-[#00382E] dark:text-gray-300 dark:hover:text-[#EDAA90]"
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-4 lg:flex">
          <button
            onClick={() => setDarkMode((prev) => !prev)}
            aria-label="Toggle dark and light mode"
            className="rounded-full border border-gray-200 p-2.5 text-[#00382E] transition hover:bg-gray-100 dark:border-gray-700 dark:text-yellow-400 dark:hover:bg-gray-800"
          >
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>

          <Link
            to="/login"
            className="inline-flex items-center gap-2 rounded-full bg-[#00382E] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#EDAA90] hover:text-[#00382E]"
          >
            <UserRound size={17} />
            Login
          </Link>
        </div>

        {/* Mobile Actions */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            onClick={() => setDarkMode((prev) => !prev)}
            aria-label="Toggle theme"
            className="rounded-lg p-2 text-[#00382E] dark:text-yellow-400"
          >
            {darkMode ? <Sun size={21} /> : <Moon size={21} />}
          </button>

          <button
            onClick={() => setIsOpen((prev) => !prev)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            className="rounded-lg p-2 text-[#00382E] dark:text-white"
          >
            {isOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`overflow-hidden border-t border-gray-100 bg-white transition-all duration-300 dark:border-gray-700 dark:bg-gray-900 lg:hidden ${
          isOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="space-y-1 px-5 py-4">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className="flex items-center justify-between rounded-lg px-4 py-3 text-sm text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"
            >
              {link.name}
              <ChevronRight size={17} />
            </Link>
          ))}

          <Link
            to="/login"
            onClick={() => setIsOpen(false)}
            className="mt-3 flex items-center justify-center gap-2 rounded-full bg-[#00382E] px-5 py-3 font-semibold text-white"
          >
            <UserRound size={18} />
            Login
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Navbar;