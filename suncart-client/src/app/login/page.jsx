"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";

export default function LoginPage() {
  const router = useRouter();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);

  // Get redirect URL after login
  const getCallbackURL = () => {
    const callbackURL = new URLSearchParams(window.location.search).get(
      "callbackURL",
    );

    if (
      callbackURL &&
      callbackURL.startsWith("/") &&
      !callbackURL.startsWith("//")
    ) {
      return callbackURL;
    }

    return "/";
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Email & Password Login
  const handleLogin = async (e) => {
    e.preventDefault();

    setError("");
    setIsLoading(true);

    try {
      const { error } = await authClient.signIn.email({
        email: formData.email,
        password: formData.password,
      });

      if (error) {
        setError(error.message || "Invalid email or password.");
        return;
      }

      // Login successful
      router.push(getCallbackURL());
      router.refresh();
    } catch (err) {
      console.error("Login failed:", err);
      setError("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };
  // Google Login
  const handleGoogleLogin = async () => {
    setError("");
    setIsGoogleLoading(true);

    try {
      await authClient.signIn.social({
        provider: "google",
        callbackURL: getCallbackURL(),
      });
    } catch (err) {
      console.error("Google login failed:", err);
      setError("Google login failed. Please try again.");
      setIsGoogleLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#faf9f5]">
      <div className="mx-auto grid min-h-screen max-w-[1500px] lg:grid-cols-2">
        {/* Left Side - Image */}
        <div className="relative hidden overflow-hidden lg:block">
          <Image
            src="https://images.unsplash.com/photo-1473116763249-2faaef81ccda?w=1200"
            alt="Summer beach"
            fill
            priority
            unoptimized
            className="object-cover"
          />

          <div className="absolute inset-0 bg-black/30" />

          <div className="absolute bottom-16 left-14 right-14 text-white">
            <p className="mb-5 text-[10px] font-semibold uppercase tracking-[4px] text-[#e5c39f]">
              The Summer Edit
            </p>

            <h1 className="max-w-lg font-serif text-6xl leading-[1.15]">
              A little sunshine makes everything better.
            </h1>

            <p className="mt-6 max-w-md text-sm leading-7 text-white/80">
              Discover your summer essentials and make every sunny moment a
              little more special.
            </p>
          </div>
        </div>

        {/* Right Side - Login Form */}
        <div className="flex items-center justify-center px-6 py-16 sm:px-12">
          <div className="w-full max-w-[430px]">
            {/* Logo */}
            <Link href="/" className="mb-14 inline-flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#d8c7ad] text-2xl text-[#a46d42]">
                ☼
              </div>

              <span className="font-serif text-3xl text-[#282821]">
                SunCart<span className="text-[#a46d42]">.</span>
              </span>
            </Link>

            {/* Heading */}
            <div className="mb-9">
              <p className="mb-3 text-[10px] font-semibold uppercase tracking-[3px] text-[#a46d42]">
                Welcome Back
              </p>

              <h2 className="font-serif text-4xl text-[#282821] sm:text-5xl">
                Sign in to your
                <span className="italic text-[#a46d42]"> sunshine.</span>
              </h2>

              <p className="mt-4 text-sm leading-6 text-[#858176]">
                Welcome back! Sign in to explore your favorite summer
                essentials.
              </p>
            </div>

            {/* Google Login */}
            <button
              onClick={handleGoogleLogin}
              disabled={isGoogleLoading || isLoading}
              className="flex w-full items-center justify-center gap-3 border border-[#e4dfd5] bg-white py-4 text-xs font-semibold text-[#45443c] transition hover:border-[#a46d42] hover:bg-[#f5f1e9] disabled:opacity-50"
            >
              <svg viewBox="0 0 48 48" className="h-5 w-5">
                <path
                  fill="#EA4335"
                  d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5Z"
                />
                <path
                  fill="#4285F4"
                  d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.73 7.18l7.28 5.64c4.25-3.92 7.49-9.72 7.49-17.29Z"
                />
                <path
                  fill="#FBBC05"
                  d="M10.53 28.59A14.5 14.5 0 0 1 9.5 24c0-1.59.27-3.13.75-4.59l-7.98-6.19A23.93 23.93 0 0 0 0 24c0 3.88.93 7.54 2.56 10.78l7.97-6.19Z"
                />
                <path
                  fill="#34A853"
                  d="M24 48c6.48 0 11.93-2.13 15.91-5.8l-7.28-5.64c-2.02 1.35-4.61 2.15-8.63 2.15-6.26 0-11.57-4.22-13.46-9.91l-7.98 6.19C6.51 43.62 14.62 48 24 48Z"
                />
              </svg>

              {isGoogleLoading ? "Connecting..." : "Continue with Google"}
            </button>

            {/* Divider */}
            <div className="my-8 flex items-center gap-4">
              <div className="h-px flex-1 bg-[#e8e3d9]" />

              <span className="text-[9px] font-medium uppercase tracking-[2px] text-[#aaa69b]">
                Or continue with email
              </span>

              <div className="h-px flex-1 bg-[#e8e3d9]" />
            </div>

            {/* Error Message */}
            {error && (
              <div
                role="alert"
                className="mb-5 border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-600"
              >
                {error}
              </div>
            )}

            {/* Login Form */}
            <form onSubmit={handleLogin} className="space-y-6">
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-[10px] font-semibold uppercase tracking-[1.5px] text-[#55544c]"
                >
                  Email Address
                </label>

                <input
                  id="email"
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  autoComplete="email"
                  className="w-full border border-[#e4dfd5] bg-white px-4 py-4 text-sm text-[#282821] outline-none transition placeholder:text-[#b2aea4] focus:border-[#a46d42]"
                />
              </div>

              <div>
                <label
                  htmlFor="password"
                  className="mb-2 block text-[10px] font-semibold uppercase tracking-[1.5px] text-[#55544c]"
                >
                  Password
                </label>

                <input
                  id="password"
                  type="password"
                  name="password"
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  autoComplete="current-password"
                  className="w-full border border-[#e4dfd5] bg-white px-4 py-4 text-sm text-[#282821] outline-none transition placeholder:text-[#b2aea4] focus:border-[#a46d42]"
                />
              </div>

              <button
                type="submit"
                disabled={isLoading || isGoogleLoading}
                className="group flex w-full items-center justify-center gap-4 bg-[#282821] py-4 text-[11px] font-semibold uppercase tracking-[2px] text-white transition duration-300 hover:bg-[#a46d42] disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isLoading ? "Signing In..." : "Sign In"}

                {!isLoading && (
                  <span className="transition-transform duration-300 group-hover:translate-x-1">
                    ↗
                  </span>
                )}
              </button>
            </form>

            {/* Register Link */}
            <p className="mt-9 text-center text-sm text-[#858176]">
              Don't have an account?
              <Link
                href="/register"
                className="ml-2 font-semibold text-[#a46d42] transition hover:text-[#282821]"
              >
                Join SunCart
              </Link>
            </p>

            <Link
              href="/"
              className="mt-8 block text-center text-[9px] font-medium uppercase tracking-[2px] text-[#aaa69b] transition hover:text-[#a46d42]"
            >
              ← Back to Home
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
