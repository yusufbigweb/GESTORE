
import { useState, useEffect } from "react";
import {
  Menu,
  X,
  UserRound,
  ChevronRight,
  Sun,
  Moon,
  LogOut,
} from "lucide-react";

import { Link, useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../firebase";
import { useAuth } from "../context/AuthContext";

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

  const { user, loading } = useAuth();
  const navigate = useNavigate();

  const [darkMode, setDarkMode] = useState(
    () => localStorage.getItem("gtstore-theme") === "dark"
  );

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
    localStorage.setItem("gtstore-theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  // Firebase Logout
  const handleLogout = async () => {
    try {
      await signOut(auth);
      setIsOpen(false);
      navigate("/login");
    } catch (error) {
      console.error("Logout Error:", error);
    }
  };

  // Authentication Button
  const AuthButton = ({ mobile = false }) => {
    if (loading) return null;

    if (user) {
      return (
        <div
          className={`flex items-center ${
            mobile ? "flex-col gap-3" : "gap-3"
          }`}
        >
          {/* User Profile */}
          <div className="flex items-center gap-2">
            {user.photoURL ? (
              <img
                src={user.photoURL}
                alt={user.displayName || "User"}
                referrerPolicy="no-referrer"
                className="h-9 w-9 rounded-full border border-gray-200 object-cover dark:border-gray-700"
              />
            ) : (
              <UserRound size={21} />
            )}

            <span className="max-w-[130px] truncate text-sm font-semibold text-gray-700 dark:text-gray-200">
              {user.displayName || "My Account"}
            </span>
          </div>

          {/* Logout */}
          <button
            onClick={handleLogout}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#00382E] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#EDAA90] hover:text-[#00382E]"
          >
            <LogOut size={17} />
            Logout
          </button>
        </div>
      );
    }

    return (
      <Link
        to="/login"
        onClick={() => setIsOpen(false)}
        className="inline-flex items-center justify-center gap-2 rounded-full bg-[#00382E] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#EDAA90] hover:text-[#00382E]"
      >
        <UserRound size={17} />
        Login
      </Link>
    );
  };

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

          {/* Theme Toggle */}
          <button
            onClick={() => setDarkMode((prev) => !prev)}
            aria-label="Toggle dark and light mode"
            className="rounded-full border border-gray-200 p-2.5 text-[#00382E] transition hover:bg-gray-100 dark:border-gray-700 dark:text-yellow-400 dark:hover:bg-gray-800"
          >
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>

          {/* Firebase Authentication */}
          <AuthButton />

        </div>

        {/* Mobile Actions */}
        <div className="flex items-center gap-2 lg:hidden">

          {/* Theme Toggle */}
          <button
            onClick={() => setDarkMode((prev) => !prev)}
            aria-label="Toggle theme"
            className="rounded-lg p-2 text-[#00382E] dark:text-yellow-400"
          >
            {darkMode ? <Sun size={21} /> : <Moon size={21} />}
          </button>

          {/* Menu Toggle */}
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
          isOpen
            ? "max-h-[600px] opacity-100"
            : "max-h-0 opacity-0"
        }`}
      >
        <div className="space-y-1 px-5 py-4">

          {/* Mobile Navigation Links */}
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className="flex items-center justify-between rounded-lg px-4 py-3 text-sm text-gray-700 transition hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"
            >
              {link.name}
              <ChevronRight size={17} />
            </Link>
          ))}

          {/* Mobile Authentication */}
          <div className="mt-4 border-t border-gray-100 pt-4 dark:border-gray-700">
            <AuthButton mobile />
          </div>

        </div>
      </div>
    </header>
  );
};

export default Navbar;
