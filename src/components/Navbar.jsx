
import { useState, useEffect, useRef } from "react";
import {
  Menu,
  X,
  UserRound,
  ChevronRight,
  ChevronDown,
  Sun,
  Moon,
  LogOut,
  CircleUserRound,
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
  const [darkMode, setDarkMode] = useState(false);
  const [profileDropdown, setProfileDropdown] = useState(false);

  const { user } = useAuth();
  const navigate = useNavigate();
  const dropdownRef = useRef(null);

  useEffect(() => {
    const savedTheme = localStorage.getItem("gtstore-theme");
    const isDark = savedTheme === "dark";

    setDarkMode(isDark);
    document.documentElement.classList.toggle("dark", isDark);
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        setProfileDropdown(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const toggleTheme = () => {
    const newTheme = !darkMode;

    setDarkMode(newTheme);
    localStorage.setItem("gtstore-theme", newTheme ? "dark" : "light");
    document.documentElement.classList.toggle("dark", newTheme);
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      setProfileDropdown(false);
      setIsOpen(false);
      navigate("/");
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  // Authentication section
  const AuthActions = ({ mobile = false }) => {
    if (!user) {
      return (
        <Link
          to="/login"
          onClick={() => setIsOpen(false)}
          className={`flex items-center justify-center gap-2 rounded-full bg-[#00382E] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#00513f] ${
            mobile ? "w-full" : ""
          }`}
        >
          <UserRound size={17} />
          Login
        </Link>
      );
    }

    return (
      <div
        ref={dropdownRef}
        className={`relative flex ${
          mobile ? "w-full flex-col items-center gap-3" : "items-center gap-3"
        }`}
      >
        {/* Profile Dropdown Trigger */}
        <button
          type="button"
          onClick={() => setProfileDropdown((prev) => !prev)}
          className="flex items-center gap-2 rounded-full px-2 py-1.5 transition hover:bg-gray-100 dark:hover:bg-gray-800"
          aria-expanded={profileDropdown}
          aria-label="Open profile menu"
        >
          <img
            src={user.photoURL || ""}
            alt={user.displayName || "Profile"}
            className="h-10 w-10 rounded-full border-2 border-[#EDAA90] object-cover"
          />

          <span className="max-w-[120px] truncate text-sm font-semibold text-gray-800 dark:text-white">
            {user.displayName || "User"}
          </span>

          <ChevronDown
            size={16}
            className={`text-gray-500 transition-transform ${
              profileDropdown ? "rotate-180" : ""
            }`}
          />
        </button>

        {/* Dropdown Menu */}
        {profileDropdown && (
          <div
            className={`absolute z-[100] min-w-[190px] overflow-hidden rounded-xl border border-gray-200 bg-white py-2 shadow-xl dark:border-gray-700 dark:bg-gray-900 ${
              mobile
                ? "left-1/2 top-full mt-2 -translate-x-1/2"
                : "right-0 top-full mt-3"
            }`}
          >
            {/* User Information */}
            <div className="border-b border-gray-100 px-4 py-3 dark:border-gray-800">
              <p className="truncate text-sm font-semibold text-gray-900 dark:text-white">
                {user.displayName || "User"}
              </p>
              <p className="truncate text-xs text-gray-500 dark:text-gray-400">
                {user.email}
              </p>
            </div>

            {/* My Account */}
            <Link
              to="/account"
              onClick={() => {
                setProfileDropdown(false);
                setIsOpen(false);
              }}
              className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-gray-700 transition hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-gray-800"
            >
              <CircleUserRound size={18} />
              My Account
            </Link>

            {/* Logout */}
            <button
              type="button"
              onClick={handleLogout}
              className="flex w-full items-center gap-3 border-t border-gray-100 px-4 py-3 text-sm font-medium text-red-600 transition hover:bg-red-50 dark:border-gray-800 dark:hover:bg-red-950/30"
            >
              <LogOut size={18} />
              Logout
            </button>
          </div>
        )}
      </div>
    );
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white/95 backdrop-blur-md dark:border-gray-800 dark:bg-gray-950/95">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">

        {/* Logo */}
        <Link
          to="/"
          onClick={() => setIsOpen(false)}
          className="flex items-center"
        >
          <span className="text-2xl font-extrabold tracking-tight text-[#00382E] dark:text-white">
            GT<span className="text-[#EDAA90]">Store</span>.
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className="text-sm font-medium text-gray-700 transition hover:text-[#00382E] dark:text-gray-300 dark:hover:text-[#EDAA90]"
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-4 lg:flex">
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="rounded-full p-2 text-gray-700 transition hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-gray-800"
          >
            {darkMode ? <Sun size={19} /> : <Moon size={19} />}
          </button>

          <AuthActions />
        </div>

        {/* Mobile Actions */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="rounded-full p-2 text-gray-700 hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-gray-800"
          >
            {darkMode ? <Sun size={19} /> : <Moon size={19} />}
          </button>

          <button
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
            className="rounded-full p-2 text-gray-800 hover:bg-gray-100 dark:text-white dark:hover:bg-gray-800"
          >
            {isOpen ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="border-t border-gray-200 bg-white px-4 py-5 dark:border-gray-800 dark:bg-gray-950 lg:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-between rounded-lg px-3 py-3 text-sm font-medium text-gray-700 transition hover:bg-gray-100 hover:text-[#00382E] dark:text-gray-300 dark:hover:bg-gray-800 dark:hover:text-[#EDAA90]"
              >
                {link.name}
                <ChevronRight size={17} />
              </Link>
            ))}

            <div className="my-3 border-t border-gray-200 dark:border-gray-800" />

            <AuthActions mobile />
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
