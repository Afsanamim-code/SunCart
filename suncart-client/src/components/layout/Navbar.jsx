"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Products", href: "/products" },
  { name: "My Profile", href: "/profile" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const pathname = usePathname();
  const router = useRouter();

  const userMenuRef = useRef(null);

  const { data: session, isPending } = authClient.useSession();
  const user = session?.user;

  const isActive = (href) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  // Close menus when route changes
  useEffect(() => {
    setIsOpen(false);
    setIsUserMenuOpen(false);
  }, [pathname]);

  // Close dropdown when clicking outside or pressing Escape
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        userMenuRef.current &&
        !userMenuRef.current.contains(event.target)
      ) {
        setIsUserMenuOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setIsUserMenuOpen(false);
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  // Logout
  const handleLogout = async () => {
    try {
      setIsLoggingOut(true);

      await authClient.signOut();

      setIsOpen(false);
      setIsUserMenuOpen(false);

      router.push("/");
      router.refresh();
    } catch (error) {
      console.error("Logout failed:", error);
    } finally {
      setIsLoggingOut(false);
    }
  };

  // User Avatar
  const Avatar = ({ size = "h-10 w-10" }) => (
    user?.image ? (
      <Image
        src={user.image}
        alt={user.name || "User"}
        width={40}
        height={40}
        unoptimized
        className={`${size} rounded-full border border-[#e5dfd3] object-cover`}
      />
    ) : (
      <div
        className={`${size} flex items-center justify-center rounded-full bg-[#eee7da] font-serif text-lg text-[#a46d42]`}
      >
        {user?.name?.charAt(0)?.toUpperCase() || "U"}
      </div>
    )
  );

  return (
    <header className="sticky top-0 z-50 bg-[#faf9f5]">

      {/* Announcement Bar */}
      <div className="group overflow-hidden bg-[#282821] py-3 text-white">
        <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused]">
          {[1, 2, 3, 4].map((item) => (
            <div
              key={item}
              className="flex shrink-0 items-center gap-8 px-4"
            >
              <span className="text-[10px] uppercase tracking-[2.5px] text-[#e8e2d6]">
                A little sunshine, a little savings.
              </span>

              <span className="text-[#d4a77d]">✳</span>

              <Link
                href="/products"
                className="text-[10px] font-semibold uppercase tracking-[2px] text-[#d4a77d] transition hover:text-white"
              >
                Explore Summer Sale ↗
              </Link>

              <span className="text-[#d4a77d]">☼</span>
            </div>
          ))}
        </div>
      </div>

      {/* Main Navbar */}
      <nav className="border-b border-[#eae7df]">

        <div className="mx-auto flex h-[82px] max-w-[1500px] items-center justify-between px-5 sm:px-8 lg:px-16">

          {/* Logo */}
          <Link
            href="/"
            className="group flex shrink-0 items-center gap-3"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#d8c7ad] text-2xl text-[#a46d42] transition-all duration-500 group-hover:rotate-45 group-hover:bg-[#a46d42] group-hover:text-white">
              ☼
            </div>

            <div>
              <h1 className="font-serif text-[27px] font-medium tracking-[-1px] text-[#282821]">
                SunCart<span className="text-[#a46d42]">.</span>
              </h1>

              <p className="-mt-1 text-[8px] font-medium uppercase tracking-[3px] text-[#99968c]">
                The Summer Edit
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-9 lg:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`group relative py-3 text-[11px] font-semibold uppercase tracking-[1.7px] transition-colors duration-300 ${
                  isActive(link.href)
                    ? "text-[#a46d42]"
                    : "text-[#77756c] hover:text-[#a46d42]"
                }`}
              >
                {link.name}

                <span
                  className={`absolute bottom-0 left-0 h-[1px] bg-[#a46d42] transition-all duration-500 ${
                    isActive(link.href)
                      ? "w-full"
                      : "w-0 group-hover:w-full"
                  }`}
                />
              </Link>
            ))}
          </div>

          {/* Desktop Authentication */}
          <div className="hidden items-center lg:flex">

            {isPending ? (
              <div className="h-10 w-32 animate-pulse bg-[#eeeae1]" />
            ) : user ? (

              <div className="relative" ref={userMenuRef}>

                <button
                  onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                  className="flex items-center gap-3 rounded-full border border-transparent py-2 pl-2 pr-3 transition-all duration-300 hover:border-[#e5dfd3] hover:bg-white/70"
                  aria-expanded={isUserMenuOpen}
                  aria-label="User menu"
                  aria-haspopup="true"
                >
                  <Avatar />

                  <div className="text-left">
                    <p className="max-w-[100px] truncate text-xs font-semibold text-[#282821]">
                      {user.name || "My Account"}
                    </p>

                    <p className="text-[9px] uppercase tracking-[1.5px] text-[#99968c]">
                      My Account
                    </p>
                  </div>

                  <span
                    className={`text-xs text-[#a46d42] transition-transform duration-300 ${
                      isUserMenuOpen ? "rotate-180" : ""
                    }`}
                  >
                    ↓
                  </span>
                </button>

                {/* User Dropdown */}
                {isUserMenuOpen && (
                  <div className="absolute right-0 top-full mt-3 w-64 animate-in fade-in slide-in-from-top-2 duration-200 border border-[#eae7df] bg-[#faf9f5] p-3 shadow-[0_15px_40px_rgba(40,40,33,0.10)]">

                    <div className="border-b border-[#eae7df] px-3 py-3">
                      <p className="text-sm font-semibold text-[#282821]">
                        {user.name}
                      </p>

                      <p className="mt-1 truncate text-xs text-[#99968c]">
                        {user.email}
                      </p>
                    </div>

                    <Link
                      href="/profile"
                      onClick={() => setIsUserMenuOpen(false)}
                      className="mt-2 flex items-center justify-between px-3 py-3 text-xs font-medium text-[#55544c] transition hover:bg-[#eee9df] hover:text-[#a46d42]"
                    >
                      My Profile
                      <span>↗</span>
                    </Link>

                    <button
                      onClick={handleLogout}
                      disabled={isLoggingOut}
                      className="flex w-full items-center justify-between px-3 py-3 text-xs font-semibold text-[#a46d42] transition hover:bg-[#f0e8dd] disabled:opacity-50"
                    >
                      {isLoggingOut ? "Logging out..." : "Logout"}
                      <span>↗</span>
                    </button>

                  </div>
                )}

              </div>

            ) : (

              <div className="flex items-center gap-6">

                <Link
                  href="/login"
                  className="text-[11px] font-semibold uppercase tracking-[1.5px] text-[#55544c] transition hover:text-[#a46d42]"
                >
                  Login
                </Link>

                <Link
                  href="/register"
                  className="group flex items-center gap-4 bg-[#282821] px-6 py-3.5 text-[10px] font-semibold uppercase tracking-[1.5px] text-white transition-all duration-300 hover:bg-[#a46d42]"
                >
                  Join SunCart

                  <span className="text-base transition-transform duration-300 group-hover:translate-x-1">
                    ↗
                  </span>
                </Link>

              </div>
            )}

          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isOpen}
            className="flex h-10 w-10 items-center justify-center border border-[#e5dfd3] text-xl text-[#282821] transition-all duration-300 hover:border-[#a46d42] hover:bg-[#a46d42] hover:text-white lg:hidden"
          >
            <span
              className={`transition-transform duration-300 ${
                isOpen ? "rotate-90" : ""
              }`}
            >
              {isOpen ? "✕" : "☰"}
            </span>
          </button>

        </div>

        {/* Mobile Navigation */}
        <div
          className={`overflow-hidden border-t border-[#eae7df] bg-[#faf9f5] transition-all duration-500 ease-in-out lg:hidden ${
            isOpen
              ? "max-h-[650px] opacity-100"
              : "max-h-0 border-transparent opacity-0"
          }`}
        >

          <div className="px-6 py-7 sm:px-9">

            <p className="mb-6 text-[9px] font-semibold uppercase tracking-[3px] text-[#aaa69b]">
              Explore SunCart
            </p>

            <div className="flex flex-col">

              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={`flex items-center justify-between border-b border-[#eae7df] py-4 text-sm transition-all duration-300 ${
                    isActive(link.href)
                      ? "font-semibold text-[#a46d42]"
                      : "text-[#55544c] hover:pl-2 hover:text-[#a46d42]"
                  }`}
                >
                  <span>{link.name}</span>
                  <span className="text-[#a46d42]">↗</span>
                </Link>
              ))}

            </div>

            {/* Mobile Authentication */}
            <div className="mt-7">

              {isPending ? (

                <div className="h-12 animate-pulse bg-[#eeeae1]" />

              ) : user ? (

                <div>

                  <div className="mb-6 flex items-center gap-3">
                    <Avatar size="h-11 w-11" />

                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-[#282821]">
                        {user.name}
                      </p>

                      <p className="truncate text-xs text-[#99968c]">
                        {user.email}
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={handleLogout}
                    disabled={isLoggingOut}
                    className="w-full border border-[#d9d4c9] py-3.5 text-xs font-semibold uppercase tracking-[2px] text-[#a46d42] transition hover:border-[#a46d42] hover:bg-[#a46d42] hover:text-white disabled:opacity-50"
                  >
                    {isLoggingOut ? "Logging out..." : "Logout"}
                  </button>

                </div>

              ) : (

                <div className="flex gap-3">

                  <Link
                    href="/login"
                    onClick={() => setIsOpen(false)}
                    className="flex-1 border border-[#282821] py-3.5 text-center text-xs font-semibold uppercase tracking-[1.5px] text-[#282821] transition hover:border-[#a46d42] hover:text-[#a46d42]"
                  >
                    Login
                  </Link>

                  <Link
                    href="/register"
                    onClick={() => setIsOpen(false)}
                    className="flex-1 bg-[#282821] py-3.5 text-center text-xs font-semibold uppercase tracking-[1.5px] text-white transition hover:bg-[#a46d42]"
                  >
                    Register
                  </Link>

                </div>
              )}

            </div>

            <p className="mt-8 text-center text-[9px] uppercase tracking-[3px] text-[#aaa69b]">
              A season of sunshine.
            </p>

          </div>

        </div>

      </nav>

    </header>
  );
}