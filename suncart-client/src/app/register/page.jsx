"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";

export default function RegisterPage() {
  const router = useRouter();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    image: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Email Registration
  const handleRegister = async (e) => {
    e.preventDefault();

    setError("");

    if (formData.password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }

    setIsLoading(true);

    try {
      const { error } = await authClient.signUp.email({
        name: formData.name,
        email: formData.email,
        password: formData.password,
        image: formData.image || undefined,
      });

      if (error) {
        setError(error.message || "Registration failed.");
        return;
      }

      router.push("/login");

    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  // Google Registration
  const handleGoogleRegister = async () => {
    setError("");
    setIsGoogleLoading(true);

    try {
      await authClient.signIn.social({
        provider: "google",
        callbackURL: "/",
      });
    } catch (err) {
      setError("Google registration failed. Please try again.");
      setIsGoogleLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#faf9f5]">

      <div className="mx-auto grid min-h-screen max-w-[1500px] lg:grid-cols-2">

        {/* Left Image Section */}
        <div className="relative hidden overflow-hidden lg:block">

          <Image
            src="https://emmajhill.com/wp-content/uploads/2018/07/Cornwall-Style-Diary-Emma-Hill-style-beige-linen-dress-lack-of-color-fedora-straw-hat-hermes-oran-sandals-beach-outfit.jpg"
            alt="Summer fashion editorial featuring a woman in a beige linen dress and straw hat"
            fill
            priority
            unoptimized
            className="object-cover"
          />

          <div className="absolute inset-0 bg-black/30" />

          <div className="absolute bottom-16 left-14 right-14 text-white">

            <p className="mb-5 text-[10px] font-semibold uppercase tracking-[4px] text-[#e5c39f]">
              Your Summer Starts Here
            </p>

            <h1 className="max-w-lg font-serif text-6xl leading-[1.15]">
              Make room for a little more sunshine.
            </h1>

            <p className="mt-6 max-w-md text-sm leading-7 text-white/80">
              Join SunCart and discover everything you need
              to make this summer unforgettable.
            </p>

          </div>

        </div>

        {/* Registration Form */}
        <div className="flex items-center justify-center px-6 py-16 sm:px-12">

          <div className="w-full max-w-[430px]">

            {/* Logo */}
            <Link href="/" className="mb-10 inline-flex items-center gap-3">

              <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#d8c7ad] text-2xl text-[#a46d42]">
                ☼
              </div>

              <span className="font-serif text-3xl text-[#282821]">
                SunCart<span className="text-[#a46d42]">.</span>
              </span>

            </Link>

            {/* Heading */}
            <div className="mb-7">

              <p className="mb-3 text-[10px] font-semibold uppercase tracking-[3px] text-[#a46d42]">
                Become a Member
              </p>

              <h2 className="font-serif text-4xl text-[#282821] sm:text-5xl">
                Join the
                <span className="italic text-[#a46d42]"> sunshine.</span>
              </h2>

              <p className="mt-4 text-sm leading-6 text-[#858176]">
                Create your account and discover your
                favorite summer essentials.
              </p>

            </div>

            {/* Google Register */}
            <button
              onClick={handleGoogleRegister}
              disabled={isGoogleLoading || isLoading}
              className="flex w-full items-center justify-center gap-3 border border-[#e4dfd5] bg-white py-4 text-xs font-semibold text-[#45443c] transition hover:border-[#a46d42] hover:bg-[#f5f1e9] disabled:opacity-50"
            >

              <svg viewBox="0 0 48 48" className="h-5 w-5">
                <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5Z"/>
                <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.73 7.18l7.28 5.64c4.25-3.92 7.49-9.72 7.49-17.29Z"/>
                <path fill="#FBBC05" d="M10.53 28.59A14.5 14.5 0 0 1 9.5 24c0-1.59.27-3.13.75-4.59l-7.98-6.19A23.93 23.93 0 0 0 0 24c0 3.88.93 7.54 2.56 10.78l7.97-6.19Z"/>
                <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.91-5.8l-7.28-5.64c-2.02 1.35-4.61 2.15-8.63 2.15-6.26 0-11.57-4.22-13.46-9.91l-7.98 6.19C6.51 43.62 14.62 48 24 48Z"/>
              </svg>

              {isGoogleLoading ? "Connecting..." : "Continue with Google"}

            </button>

            {/* Divider */}
            <div className="my-7 flex items-center gap-4">

              <div className="h-px flex-1 bg-[#e8e3d9]" />

              <span className="text-[9px] uppercase tracking-[2px] text-[#aaa69b]">
                Or register with email
              </span>

              <div className="h-px flex-1 bg-[#e8e3d9]" />

            </div>

            {/* Error */}
            {error && (
              <div
                role="alert"
                className="mb-5 border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-600"
              >
                {error}
              </div>
            )}

            {/* Form */}
            <form onSubmit={handleRegister} className="space-y-5">

              {/* Name */}
              <div>

                <label
                  htmlFor="name"
                  className="mb-2 block text-[10px] font-semibold uppercase tracking-[1.5px] text-[#55544c]"
                >
                  Full Name
                </label>

                <input
                  id="name"
                  type="text"
                  name="name"
                  placeholder="Your full name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  autoComplete="name"
                  className="w-full border border-[#e4dfd5] bg-white px-4 py-3.5 text-sm outline-none transition placeholder:text-[#b2aea4] focus:border-[#a46d42]"
                />

              </div>

              {/* Email */}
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
                  className="w-full border border-[#e4dfd5] bg-white px-4 py-3.5 text-sm outline-none transition placeholder:text-[#b2aea4] focus:border-[#a46d42]"
                />

              </div>

              {/* Photo URL */}
              <div>

                <label
                  htmlFor="image"
                  className="mb-2 block text-[10px] font-semibold uppercase tracking-[1.5px] text-[#55544c]"
                >
                  Profile Photo URL
                  <span className="ml-2 font-normal normal-case tracking-normal text-[#aaa69b]">
                    (Optional)
                  </span>
                </label>

                <input
                  id="image"
                  type="url"
                  name="image"
                  placeholder="https://example.com/photo.jpg"
                  value={formData.image}
                  onChange={handleChange}
                  className="w-full border border-[#e4dfd5] bg-white px-4 py-3.5 text-sm outline-none transition placeholder:text-[#b2aea4] focus:border-[#a46d42]"
                />

              </div>

              {/* Password */}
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
                  placeholder="Minimum 8 characters"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  minLength={8}
                  autoComplete="new-password"
                  className="w-full border border-[#e4dfd5] bg-white px-4 py-3.5 text-sm outline-none transition placeholder:text-[#b2aea4] focus:border-[#a46d42]"
                />

              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={isLoading || isGoogleLoading}
                className="group flex w-full items-center justify-center gap-4 bg-[#282821] py-4 text-[11px] font-semibold uppercase tracking-[2px] text-white transition duration-300 hover:bg-[#a46d42] disabled:cursor-not-allowed disabled:opacity-50"
              >

                {isLoading ? "Creating Account..." : "Create Account"}

                {!isLoading && (
                  <span className="transition-transform duration-300 group-hover:translate-x-1">
                    ↗
                  </span>
                )}

              </button>

            </form>

            {/* Login Link */}
            <p className="mt-8 text-center text-sm text-[#858176]">

              Already have an account?

              <Link
                href="/login"
                className="ml-2 font-semibold text-[#a46d42] transition hover:text-[#282821]"
              >
                Sign In
              </Link>

            </p>

            <Link
              href="/"
              className="mt-7 block text-center text-[9px] font-medium uppercase tracking-[2px] text-[#aaa69b] transition hover:text-[#a46d42]"
            >
              ← Back to Home
            </Link>

          </div>

        </div>

      </div>

    </main>
  );
}