
"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";

export default function ProfilePage() {
  const router = useRouter();

  const { data: session, isPending } = authClient.useSession();

  const user = session?.user;

  // Redirect if user is not logged in
  useEffect(() => {
    if (!isPending && !user) {
      router.replace("/login");
    }
  }, [isPending, user, router]);

  // Loading state
  if (isPending || !user) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#faf9f6]">
        <p className="text-sm tracking-widest text-[#b17b52]">
          LOADING PROFILE...
        </p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#faf9f6] px-5 py-12 text-[#25251f]">
      <div className="mx-auto max-w-6xl">

        {/* Breadcrumb */}
        <div className="mb-10 flex items-center gap-2 text-sm text-gray-400">
          <Link href="/" className="transition hover:text-black">
            Home
          </Link>

          <span>/</span>

          <span className="text-[#25251f]">
            My Profile
          </span>
        </div>

        {/* Page Heading */}
        <div className="mb-12">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-[#b17b52]">
            Your Personal Space
          </p>

          <h1 className="text-4xl font-light tracking-tight sm:text-5xl">
            My <span className="font-semibold">Account.</span>
          </h1>

          <p className="mt-4 text-sm text-gray-500">
            Manage your personal information and account settings.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[340px_1fr]">

          {/* Profile Sidebar */}
          <aside className="h-fit border border-[#eae7df] bg-white p-8">
            <div className="text-center">

              {/* Profile Image */}
              <div className="mx-auto mb-6 h-28 w-28 overflow-hidden rounded-full border-4 border-[#f3eee5]">
                {user.image ? (
                  <img
                    src={user.image}
                    alt={user.name || "Profile"}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-[#f3eee5] text-3xl font-semibold text-[#b17b52]">
                    {user.name?.charAt(0)?.toUpperCase() || "U"}
                  </div>
                )}
              </div>

              <h2 className="text-xl font-medium">
                {user.name || "User"}
              </h2>

              <p className="mt-2 break-all text-sm text-gray-400">
                {user.email}
              </p>

              <div className="mt-6 inline-flex items-center gap-2 bg-[#f3f0e8] px-4 py-2 text-xs font-medium uppercase tracking-wider text-[#94704f]">
                <span className="h-2 w-2 rounded-full bg-green-600" />
                Active Member
              </div>
            </div>

            <div className="my-8 border-t border-[#eeeae2]" />

            {/* Sidebar Navigation */}
            <nav className="space-y-2 text-sm">

              <Link
                href="/profile"
                className="flex items-center justify-between bg-[#f7f4ed] px-4 py-3 font-medium"
              >
                My Profile
                <span>→</span>
              </Link>

              <Link
                href="/products"
                className="flex items-center justify-between px-4 py-3 text-gray-500 transition hover:bg-[#f7f4ed] hover:text-black"
              >
                Browse Products
                <span>→</span>
              </Link>

              <Link
                href="/"
                className="flex items-center justify-between px-4 py-3 text-gray-500 transition hover:bg-[#f7f4ed] hover:text-black"
              >
                Back to Home
                <span>→</span>
              </Link>

            </nav>
          </aside>

          {/* Main Profile Content */}
          <section className="border border-[#eae7df] bg-white p-6 sm:p-10">

            {/* Section Heading */}
            <div className="mb-10 flex flex-wrap items-center justify-between gap-4">

              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#b17b52]">
                  Account Details
                </p>

                <h2 className="mt-3 text-2xl font-medium">
                  Personal Information
                </h2>

                <p className="mt-2 text-sm text-gray-400">
                  Your personal details and contact information.
                </p>
              </div>

              {/* Edit Profile Button */}
              <Link
                href="/profile/update"
                className="border border-[#25251f] px-6 py-3 text-xs font-semibold uppercase tracking-widest transition hover:bg-[#25251f] hover:text-white"
              >
                Edit Profile
              </Link>

            </div>

            {/* User Information */}
            <div className="space-y-8">

              <div className="grid gap-8 sm:grid-cols-2">

                {/* Full Name */}
                <div className="border-b border-[#eeeae2] pb-5">
                  <p className="mb-3 text-xs uppercase tracking-widest text-gray-400">
                    Full Name
                  </p>

                  <p className="text-base font-medium">
                    {user.name || "Not provided"}
                  </p>
                </div>

                {/* Email */}
                <div className="border-b border-[#eeeae2] pb-5">
                  <p className="mb-3 text-xs uppercase tracking-widest text-gray-400">
                    Email Address
                  </p>

                  <p className="break-all text-base font-medium">
                    {user.email}
                  </p>
                </div>

                {/* Account Status */}
                <div className="border-b border-[#eeeae2] pb-5">
                  <p className="mb-3 text-xs uppercase tracking-widest text-gray-400">
                    Account Status
                  </p>

                  <p className="text-base font-medium text-green-700">
                    Active
                  </p>
                </div>

                {/* Account Type */}
                <div className="border-b border-[#eeeae2] pb-5">
                  <p className="mb-3 text-xs uppercase tracking-widest text-gray-400">
                    Account Type
                  </p>

                  <p className="text-base font-medium">
                    Customer
                  </p>
                </div>

              </div>

              {/* Bottom Banner */}
              <div className="bg-[#f8f6f0] p-6">

                <h3 className="text-lg font-medium">
                  Enjoy your summer shopping!
                </h3>

                <p className="mt-2 text-sm leading-7 text-gray-500">
                  Discover our latest summer essentials and find something
                  special for your next sunny adventure.
                </p>

                <Link
                  href="/products"
                  className="mt-5 inline-block border-b border-[#25251f] pb-1 text-xs font-semibold uppercase tracking-widest transition hover:text-[#b17b52]"
                >
                  Explore Collection →
                </Link>

              </div>

            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
