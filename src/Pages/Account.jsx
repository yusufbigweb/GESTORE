
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import {
  UserRound,
  Mail,
  ShieldCheck,
  ShoppingBag,
  LogOut,
  ArrowLeft,
  ExternalLink,
  Loader2,
} from "lucide-react";

import { auth } from "../firebase";
import { useAuth } from "../context/AuthContext";

const Account = () => {
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();

  const [loggingOut, setLoggingOut] = useState(false);

  // SuperProfile Store URL
  const superProfileUrl = import.meta.env.VITE_SUPERPROFILE_URL;

  // Logout
  const handleLogout = async () => {
    try {
      setLoggingOut(true);
      await signOut(auth);
      navigate("/login");
    } catch (error) {
      console.error("Logout Error:", error);
    } finally {
      setLoggingOut(false);
    }
  };

  if (authLoading) {
    return (
      <main className="flex min-h-[70vh] items-center justify-center bg-[#F8F7F4] dark:bg-gray-950">
        <Loader2 className="h-8 w-8 animate-spin text-[#00382E] dark:text-[#EDAA90]" />
      </main>
    );
  }

  // User not logged in
  if (!user) {
    return (
      <main className="flex min-h-[70vh] items-center justify-center bg-[#F8F7F4] px-5 dark:bg-gray-950">
        <div className="w-full max-w-md rounded-2xl border border-gray-200 bg-white p-8 text-center dark:border-gray-800 dark:bg-gray-900">
          <UserRound className="mx-auto mb-4 h-12 w-12 text-gray-400" />

          <h1 className="text-xl font-bold text-gray-900 dark:text-white">
            Login Required
          </h1>

          <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
            Please sign in with Google to access your account.
          </p>

          <Link
            to="/login"
            className="mt-6 inline-flex rounded-xl bg-[#00382E] px-6 py-3 font-semibold text-white hover:bg-[#EDAA90] hover:text-[#00382E]"
          >
            Continue with Google
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#F8F7F4] px-5 py-12 dark:bg-gray-950">

      <div className="mx-auto max-w-5xl">

        {/* Back Button */}
        <Link
          to="/"
          className="mb-7 inline-flex items-center gap-2 text-sm font-medium text-gray-600 transition hover:text-[#00382E] dark:text-gray-400 dark:hover:text-[#EDAA90]"
        >
          <ArrowLeft size={18} />
          Back to Store
        </Link>

        {/* Page Heading */}
        <div className="mb-8">
          <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white">
            My Account
          </h1>

          <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
            Manage your profile and purchases.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">

          {/* Profile Card */}
          <section className="rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">

            <div className="flex flex-col items-center text-center">

              {/* Profile Image */}
              {user.photoURL ? (
                <img
                  src={user.photoURL}
                  alt={user.displayName || "User"}
                  referrerPolicy="no-referrer"
                  className="h-24 w-24 rounded-full border-4 border-gray-100 object-cover dark:border-gray-800"
                />
              ) : (
                <div className="flex h-24 w-24 items-center justify-center rounded-full bg-gray-100 dark:bg-gray-800">
                  <UserRound size={40} className="text-gray-400" />
                </div>
              )}

              <h2 className="mt-4 text-xl font-bold text-gray-900 dark:text-white">
                {user.displayName || "GTStore User"}
              </h2>

              <p className="mt-1 break-all text-sm text-gray-500 dark:text-gray-400">
                {user.email}
              </p>

              <span className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-green-50 px-3 py-1.5 text-xs font-semibold text-green-700 dark:bg-green-900/30 dark:text-green-400">
                <ShieldCheck size={14} />
                Google Verified
              </span>

            </div>

            <div className="mt-6 border-t border-gray-100 pt-5 dark:border-gray-800">

              <div className="flex items-center gap-3">
                <Mail size={18} className="text-gray-400" />
                <div className="min-w-0">
                  <p className="text-xs text-gray-400">Email Address</p>
                  <p className="break-all text-sm font-medium text-gray-800 dark:text-gray-200">
                    {user.email}
                  </p>
                </div>
              </div>

              <div className="mt-5 flex items-center gap-3">
                <UserRound size={18} className="text-gray-400" />
                <div className="min-w-0">
                  <p className="text-xs text-gray-400">User ID</p>
                  <p className="break-all text-xs font-medium text-gray-700 dark:text-gray-300">
                    {user.uid}
                  </p>
                </div>
              </div>

            </div>

            {/* Logout */}
            <button
              onClick={handleLogout}
              disabled={loggingOut}
              className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl border border-red-200 px-4 py-3 text-sm font-semibold text-red-600 transition hover:bg-red-50 disabled:opacity-60 dark:border-red-900 dark:hover:bg-red-950/30"
            >
              {loggingOut ? (
                <Loader2 size={18} className="animate-spin" />
              ) : (
                <LogOut size={18} />
              )}
              {loggingOut ? "Logging out..." : "Logout"}
            </button>

          </section>

          {/* Purchases Section */}
          <section className="lg:col-span-2">

            <div className="rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">

              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-[#00382E]/10 p-3 dark:bg-[#EDAA90]/10">
                  <ShoppingBag
                    size={23}
                    className="text-[#00382E] dark:text-[#EDAA90]"
                  />
                </div>

                <div>
                  <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                    My Purchases
                  </h2>

                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Your purchased digital products.
                  </p>
                </div>
              </div>

              {/* Purchase History */}
              <div className="mt-8 rounded-xl border border-dashed border-gray-300 px-5 py-12 text-center dark:border-gray-700">

                <ShoppingBag
                  size={42}
                  className="mx-auto text-gray-300 dark:text-gray-600"
                />

                <h3 className="mt-4 text-lg font-semibold text-gray-800 dark:text-white">
                  Your Purchase History
                </h3>

                <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-gray-500 dark:text-gray-400">
                  View your purchased eBooks, courses and digital products through your SuperProfile account.
                </p>

                {superProfileUrl ? (
                  <a
                    href={superProfileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-[#00382E] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#EDAA90] hover:text-[#00382E]"
                  >
                    View My Purchases
                    <ExternalLink size={16} />
                  </a>
                ) : (
                  <p className="mt-5 text-xs text-gray-400">
                    SuperProfile store URL is not configured yet.
                  </p>
                )}

              </div>

            </div>

          </section>

        </div>
      </div>
    </main>
  );
};

export default Account;
