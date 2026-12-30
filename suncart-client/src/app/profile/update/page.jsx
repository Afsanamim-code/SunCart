"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";

export default function UpdateProfilePage() {
  const router = useRouter();

  const { data: session, isPending, refetch } = authClient.useSession();

  const user = session?.user;

  const [formData, setFormData] = useState({
    name: "",
    image: "",
  });

  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Redirect if user is not logged in
  useEffect(() => {
    if (!isPending && !user) {
      router.replace("/login");
    }
  }, [isPending, user, router]);

  // Load user information
  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || "",
        image: user.image || "",
      });
    }
  }, [user]);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Save updated profile
  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (formData.name.trim().length < 2) {
      setError("Name must be at least 2 characters.");
      return;
    }

    setIsSaving(true);

    try {
      const { error } = await authClient.updateUser({
        name: formData.name.trim(),
        image: formData.image.trim() || null,
      });

      if (error) {
        setError(error.message || "Failed to update profile.");
        return;
      }

      await refetch();

      setSuccess("Profile updated successfully!");

      setTimeout(() => {
        router.push("/profile");
        router.refresh();
      }, 1000);
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setIsSaving(false);
    }
  };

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
      <div className="mx-auto max-w-4xl">

        {/* Breadcrumb */}
        <div className="mb-10 flex items-center gap-2 text-sm text-gray-400">
          <Link href="/" className="transition hover:text-black">
            Home
          </Link>
          <span>/</span>
          <Link href="/profile" className="transition hover:text-black">
            My Profile
          </Link>
          <span>/</span>
          <span className="text-[#25251f]">Update Information</span>
        </div>

        {/* Heading */}
        <div className="mb-10">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-[#b17b52]">
            Personal Information
          </p>

          <h1 className="text-4xl font-light tracking-tight sm:text-5xl">
            Update <span className="font-semibold">Profile.</span>
          </h1>

          <p className="mt-4 text-sm text-gray-500">
            Keep your personal information up to date.
          </p>
        </div>

        {/* Update Form */}
        <section className="border border-[#eae7df] bg-white p-6 sm:p-10">

          <div className="mb-8">
            <h2 className="text-2xl font-medium">
              Edit Your Information
            </h2>

            <p className="mt-2 text-sm text-gray-400">
              Update your name and profile photo.
            </p>
          </div>

          {/* Current Profile Photo */}
          <div className="mb-8 flex items-center gap-5">
            {formData.image ? (
              <img
                src={formData.image}
                alt={formData.name || "Profile"}
                className="h-20 w-20 rounded-full border border-[#eae7df] object-cover"
              />
            ) : (
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#f3eee5] text-2xl font-semibold text-[#b17b52]">
                {formData.name?.charAt(0)?.toUpperCase() || "U"}
              </div>
            )}

            <div>
              <p className="font-medium">{user.name}</p>
              <p className="mt-1 text-sm text-gray-400">
                {user.email}
              </p>
            </div>
          </div>

          {/* Success Message */}
          {success && (
            <div className="mb-6 border border-green-200 bg-green-50 px-5 py-4 text-sm text-green-700">
              {success}
            </div>
          )}

          {/* Error Message */}
          {error && (
            <div className="mb-6 border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-600">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-7">

            {/* Name */}
            <div>
              <label className="mb-3 block text-sm font-medium">
                Full Name
              </label>

              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                minLength={2}
                className="w-full border border-[#eae7df] bg-[#faf9f6] px-5 py-4 text-sm outline-none transition focus:border-[#b17b52]"
                placeholder="Enter your name"
              />
            </div>

            {/* Email */}
            <div>
              <label className="mb-3 block text-sm font-medium">
                Email Address
              </label>

              <input
                type="email"
                value={user.email || ""}
                disabled
                className="w-full cursor-not-allowed border border-[#eae7df] bg-gray-100 px-5 py-4 text-sm text-gray-400 outline-none"
              />

              <p className="mt-2 text-xs text-gray-400">
                Email address cannot be changed here.
              </p>
            </div>

            {/* Image URL */}
            <div>
              <label className="mb-3 block text-sm font-medium">
                Profile Photo URL
              </label>

              <input
                type="url"
                name="image"
                value={formData.image}
                onChange={handleChange}
                className="w-full border border-[#eae7df] bg-[#faf9f6] px-5 py-4 text-sm outline-none transition focus:border-[#b17b52]"
                placeholder="Enter your photo URL"
              />
            </div>

            {/* Buttons */}
            <div className="flex flex-wrap gap-3 pt-3">

              <button
                type="submit"
                disabled={isSaving}
                className="bg-[#25251f] px-8 py-4 text-xs font-semibold uppercase tracking-widest text-white transition hover:bg-[#b17b52] disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isSaving ? "Saving..." : "Save Changes"}
              </button>

              <Link
                href="/profile"
                className="border border-[#eae7df] px-8 py-4 text-xs font-semibold uppercase tracking-widest transition hover:bg-gray-100"
              >
                Cancel
              </Link>

            </div>
          </form>
        </section>
      </div>
    </main>
  );
}