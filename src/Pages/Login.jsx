
import { Link } from "react-router-dom";
import {
  Mail,
  LockKeyhole,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";

const Login = () => {
  const handleGoogleLogin = () => {
    alert("Google Authentication integration coming soon!");
  };

  return (
    <main className="flex min-h-[80vh] items-center justify-center bg-[#F8F7F4] px-5 py-14 transition-colors dark:bg-gray-950">

      <div className="w-full max-w-md rounded-2xl border border-gray-200 bg-white p-7 shadow-sm transition-colors dark:border-gray-800 dark:bg-gray-900 sm:p-10">

        {/* Logo */}
        <Link
          to="/"
          className="block text-center text-3xl font-extrabold text-[#00382E] dark:text-white"
        >
          GT<span className="text-[#EDAA90]">Store.</span>
        </Link>

        {/* Heading */}
        <div className="mt-8 text-center">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Welcome Back!
          </h1>

          <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
            Sign in to continue your learning journey.
          </p>
        </div>

        {/* Google Login */}
        <button
          onClick={handleGoogleLogin}
          className="mt-8 flex w-full items-center justify-center gap-3 rounded-xl border border-gray-300 bg-white px-5 py-3.5 font-semibold text-gray-700 transition hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-800 dark:text-white dark:hover:bg-gray-700"
        >
          <svg viewBox="0 0 48 48" className="h-5 w-5">
            <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
            <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.77 7.18l7.73 6C44.4 37.93 46.98 31.71 46.98 24.55z" />
            <path fill="#FBBC05" d="M10.53 28.59A14.4 14.4 0 0 1 9.75 24c0-1.59.27-3.13.76-4.59l-7.98-6.19A23.9 23.9 0 0 0 0 24c0 3.88.93 7.56 2.56 10.78l7.97-6.19z" />
            <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.9-5.8l-7.73-6c-2.14 1.45-4.89 2.3-8.17 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
          </svg>
          Continue with Google
        </button>

        {/* Divider */}
        <div className="my-7 flex items-center gap-4">
          <div className="h-px flex-1 bg-gray-200 dark:bg-gray-700" />
          <span className="text-xs text-gray-400">OR CONTINUE WITH EMAIL</span>
          <div className="h-px flex-1 bg-gray-200 dark:bg-gray-700" />
        </div>

        {/* Email Form */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            alert("Email login integration coming soon!");
          }}
          className="space-y-5"
        >
          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-300">
              Email Address
            </label>

            <div className="flex items-center gap-3 rounded-xl border border-gray-200 px-4 py-3 dark:border-gray-700 dark:bg-gray-800">
              <Mail size={19} className="text-gray-400" />

              <input
                type="email"
                required
                placeholder="you@example.com"
                className="w-full bg-transparent text-sm outline-none dark:text-white"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-300">
              Password
            </label>

            <div className="flex items-center gap-3 rounded-xl border border-gray-200 px-4 py-3 dark:border-gray-700 dark:bg-gray-800">
              <LockKeyhole size={19} className="text-gray-400" />

              <input
                type="password"
                required
                placeholder="Enter your password"
                className="w-full bg-transparent text-sm outline-none dark:text-white"
              />
            </div>
          </div>

          <div className="text-right">
            <Link
              to="/forgot-password"
              className="text-sm font-medium text-[#00382E] hover:text-[#EDAA90] dark:text-[#EDAA90]"
            >
              Forgot Password?
            </Link>
          </div>

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#00382E] py-3.5 font-semibold text-white transition hover:bg-[#EDAA90] hover:text-[#00382E]"
          >
            Sign In
            <ArrowRight size={18} />
          </button>
        </form>

        {/* Register */}
        <p className="mt-7 text-center text-sm text-gray-500 dark:text-gray-400">
          Don't have an account?{" "}
          <Link
            to="/register"
            className="font-bold text-[#00382E] hover:text-[#EDAA90] dark:text-[#EDAA90]"
          >
            Create Account
          </Link>
        </p>

        {/* Security */}
        <div className="mt-8 flex items-center justify-center gap-2 text-xs text-gray-400">
          <ShieldCheck size={16} />
          Your information is safe and secure.
        </div>

      </div>
    </main>
  );
};

export default Login;
