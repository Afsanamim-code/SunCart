"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Star,
  Search,
  ArrowUpRight,
  SlidersHorizontal,
  X,
  ArrowRight,
} from "lucide-react";

import products from "@/data/products";

const categories = [
  "All Products",
  "Accessories",
  "Skincare",
  "Lifestyle",
  "Fashion",
  "Beauty",
];

export default function ProductsPage() {
  const [activeCategory, setActiveCategory] = useState("All Products");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("featured");

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (activeCategory !== "All Products") {
      result = result.filter((product) => product.category === activeCategory);
    }

    if (search.trim()) {
      result = result.filter((product) =>
        product.name.toLowerCase().includes(search.toLowerCase()),
      );
    }


    if (sort === "low") {
      result.sort((a, b) => a.price - b.price);
    } else if (sort === "high") {
      result.sort((a, b) => b.price - a.price);
    } else if (sort === "rating") {
      result.sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [activeCategory, search, sort]);

  const clearFilters = () => {
    setSearch("");
    setActiveCategory("All Products");
    setSort("featured");
  };

  return (
    <main className="min-h-screen overflow-hidden bg-[#faf8f4] text-[#292720]">
      {/* ================= HERO SECTION ================= */}

      <section className="relative overflow-hidden bg-[#eee9df]">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 md:grid-cols-2 md:px-8 md:py-24">
          {/* Hero Content */}

          <div className="relative z-10">
            <div className="mb-8 flex items-center gap-3">
              <span className="h-px w-10 bg-[#a46d42]" />

              <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#a46d42]">
                The art of summer living
              </p>
            </div>

            <h1 className="max-w-xl font-serif text-6xl leading-[1.05] tracking-tight md:text-7xl lg:text-[86px]">
              A Season
              <br />
              of <span className="italic text-[#a46d42]">Beautiful</span>
              <br />
              Things.
            </h1>

            <p className="mt-7 max-w-md text-sm leading-8 text-[#777168] md:text-base">
              Thoughtfully selected essentials for slower mornings, golden
              afternoons and everything that makes summer worth remembering.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-6">
              <a
                href="#collection"
                className="group inline-flex items-center gap-4 border-b border-[#a46d42] pb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#a46d42]"
              >
                Explore the collection
                <ArrowUpRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </a>

              <span className="text-[10px] uppercase tracking-[0.18em] text-[#a49b90]">
                Curated for sunny days
              </span>
            </div>

            {/* Decorative numbering */}

            <div className="mt-16 hidden items-center gap-4 md:flex">
              <span className="font-serif text-4xl italic text-[#c8b6a3]">
                01
              </span>

              <span className="h-px w-16 bg-[#d7cbbd]" />

              <span className="text-[9px] uppercase tracking-[0.25em] text-[#a49b90]">
                Summer Collection / 2026
              </span>
            </div>
          </div>

          {/* Editorial Hero Visual */}

          <div className="relative mx-auto w-full max-w-[510px]">
            {/* Background shape */}

            <div className="absolute right-0 top-10 h-[85%] w-[80%] rounded-t-full bg-[#d8c4ad]" />

            {/* Main image */}

            <div className="relative z-10 ml-5 h-[390px] overflow-hidden rounded-t-full sm:h-[500px]">
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />

              <Image
                src={products[0]?.image || "/placeholder.png"}
                alt="SunCart summer collection"
                fill
                unoptimized
                priority
                sizes="(max-width: 768px) 90vw, 45vw"
                className="object-cover transition-transform duration-1000 hover:scale-105"
              />

              <div className="absolute bottom-8 left-8 text-white">
                <p className="text-[10px] uppercase tracking-[0.3em]">
                  Discover the feeling
                </p>

                <p className="mt-2 font-serif text-3xl italic">
                  Made for summer.
                </p>
              </div>
            </div>

            {/* Floating label */}

            <div className="absolute -left-1 top-16 z-20 flex h-24 w-24 flex-col items-center justify-center rounded-full bg-[#faf8f4] shadow-lg sm:-left-7 sm:h-28 sm:w-28">
              <span className="font-serif text-3xl italic text-[#a46d42]">
                S
              </span>

              <span className="text-[8px] uppercase tracking-[0.2em]">
                SunCart Edit
              </span>
            </div>

            {/* Side caption */}

            <div className="absolute -right-1 bottom-5 hidden rotate-90 text-[9px] uppercase tracking-[0.3em] text-[#a46d42] sm:block">
              Summer essentials — 2026
            </div>
          </div>
        </div>
      </section>

      {/* ================= COLLECTION INTRO ================= */}

      <section
        id="collection"
        className="mx-auto max-w-7xl px-5 pb-20 pt-24 md:px-8 md:pb-28"
      >
        <div className="mb-12 grid gap-6 md:grid-cols-2 md:items-end">
          <div>
            <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.3em] text-[#a46d42]">
              A little something for everyone
            </p>

            <h2 className="font-serif text-5xl leading-tight md:text-6xl">
              The Summer
              <br />
              <span className="italic text-[#a46d42]">Collection.</span>
            </h2>
          </div>

          <div className="md:justify-self-end">
            <p className="max-w-sm text-sm leading-7 text-[#858078]">
              From everyday favourites to thoughtful little luxuries, discover
              pieces that make the everyday feel special.
            </p>

            <div className="mt-5 flex items-center gap-3">
              <span className="h-px w-10 bg-[#a46d42]" />
              <span className="text-[10px] uppercase tracking-[0.2em] text-[#a46d42]">
                Find your favourites
              </span>
            </div>
          </div>
        </div>

        {/* ================= SEARCH & FILTER TOOLBAR ================= */}

        <div className="mb-8 flex flex-col gap-5 border-y border-[#e8e2d9] py-5 lg:flex-row lg:items-center lg:justify-between">
          {/* Search */}

          <div className="relative w-full lg:max-w-sm">
            <Search
              size={17}
              className="absolute left-0 top-1/2 -translate-y-1/2 text-[#a46d42]"
            />

            <input
              type="text"
              placeholder="Find something lovely..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full border-b border-transparent bg-transparent py-3 pl-8 pr-8 text-sm outline-none transition placeholder:text-[#aaa197] focus:border-[#a46d42]"
            />

            {search && (
              <button
                onClick={() => setSearch("")}
                aria-label="Clear search"
                className="absolute right-1 top-1/2 -translate-y-1/2 text-[#a49b90] hover:text-[#a46d42]"
              >
                <X size={16} />
              </button>
            )}
          </div>

          {/* Sort */}

          <div className="flex items-center gap-3">
            <SlidersHorizontal size={15} className="text-[#a46d42]" />

            <span className="whitespace-nowrap text-[10px] font-semibold uppercase tracking-[0.2em] text-[#858078]">
              Sort by
            </span>

            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="min-w-0 cursor-pointer border-b border-[#e8e2d9] bg-transparent px-2 py-3 text-xs outline-none focus:border-[#a46d42]"
            >
              <option value="featured">Featured</option>
              <option value="low">Price: Low to High</option>
              <option value="high">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </div>

        {/* ================= CATEGORY NAVIGATION ================= */}

        <div className="mb-12 flex items-center gap-3 overflow-x-auto pb-3">
          {categories.map((category, index) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`group flex shrink-0 items-center gap-2 rounded-full border px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.12em] transition-all duration-300 ${
                activeCategory === category
                  ? "border-[#a46d42] bg-[#a46d42] text-white"
                  : "border-[#e8e2d9] bg-transparent text-[#777168] hover:border-[#a46d42] hover:text-[#a46d42]"
              }`}
            >
              {index === 0 && (
                <span className="h-1.5 w-1.5 rounded-full bg-current" />
              )}

              {category}
            </button>
          ))}
        </div>

        {/* ================= PRODUCT COUNT ================= */}

        <div className="mb-7 flex items-end justify-between">
          <div>
            <p className="font-serif text-2xl">Discover the edit</p>

            <p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-[#a49b90]">
              {filteredProducts.length} carefully selected pieces
            </p>
          </div>

          <span className="hidden text-[10px] uppercase tracking-[0.2em] text-[#a46d42] sm:block">
            SUNCART / COLLECTION
          </span>
        </div>

        {/* ================= PRODUCT GRID ================= */}

        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-2 gap-x-4 gap-y-12 sm:gap-x-7 lg:grid-cols-3 xl:grid-cols-4">
            {filteredProducts.map((product, index) => (
              <article key={product.id} className="group min-w-0">
                {/* Image Container */}

                <Link
                  href={`/products/${product.id}`}
                  className="relative block aspect-[4/5] overflow-hidden bg-[#eee9df]"
                >
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    unoptimized
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />

                  {/* Image overlay */}

                  <div className="absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/10" />

                  {/* Product badge */}

                  {product.badge && (
                    <span className="absolute left-3 top-3 bg-[#faf8f4] px-3 py-2 text-[8px] font-semibold uppercase tracking-[0.15em] text-[#a46d42]">
                      {product.badge}
                    </span>
                  )}

                  {/* Product Number */}

                  <span className="absolute right-3 top-3 text-[9px] font-medium tracking-widest text-white drop-shadow">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  {/* Hover Button */}

                  <div className="absolute inset-x-3 bottom-3 translate-y-3 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                    <span className="flex items-center justify-center gap-3 bg-[#faf8f4] py-4 text-[9px] font-semibold uppercase tracking-[0.2em] text-[#292720]">
                      Discover Product
                      <ArrowUpRight size={14} />
                    </span>
                  </div>
                </Link>

                {/* Product Details */}

                <div className="pt-4">
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <p className="truncate text-[9px] font-semibold uppercase tracking-[0.2em] text-[#a46d42]">
                      {product.category}
                    </p>

                    <div className="flex shrink-0 items-center gap-1">
                      <Star
                        size={11}
                        fill="#b58a50"
                        className="text-[#b58a50]"
                      />

                      <span className="text-[10px] text-[#777168]">
                        {product.rating}
                      </span>
                    </div>
                  </div>

                  <Link href={`/products/${product.id}`}>
                    <h3 className="line-clamp-2 font-serif text-base leading-snug transition-colors duration-300 group-hover:text-[#a46d42] sm:text-lg">
                      {product.name}
                    </h3>
                  </Link>

                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    <span className="text-sm font-semibold">
                      ৳{product.price}
                    </span>

                    {product.oldPrice && (
                      <span className="text-xs text-[#aaa197] line-through">
                        ৳{product.oldPrice}
                      </span>
                    )}
                  </div>

                  <p className="mt-2 text-[9px] tracking-wide text-[#a49b90]">
                    {product.reviews ?? 0} customer reviews
                  </p>

                  {/* Mobile Details Link */}

                  <Link
                    href={`/products/${product.id}`}
                    className="mt-4 inline-flex items-center gap-2 border-b border-[#d8c4ad] pb-1 text-[9px] font-semibold uppercase tracking-[0.15em] text-[#a46d42] transition-all hover:gap-4 sm:hidden"
                  >
                    View Details
                    <ArrowRight size={12} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="py-28 text-center">
            <p className="mb-4 font-serif text-4xl italic text-[#a46d42]">
              Nothing here just yet.
            </p>

            <p className="text-sm text-[#858078]">
              Try another search or explore a different category.
            </p>

            <button
              onClick={clearFilters}
              className="mt-7 border-b border-[#a46d42] pb-2 text-xs font-semibold uppercase tracking-widest text-[#a46d42]"
            >
              Clear Filters
            </button>
          </div>
        )}
      </section>

      {/* ================= EDITORIAL BOTTOM BANNER ================= */}

      <section className="relative overflow-hidden bg-[#eee9df]">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-20 md:grid-cols-2 md:px-8 md:py-28">
          <div>
            <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.3em] text-[#a46d42]">
              A note from SunCart
            </p>

            <h2 className="font-serif text-5xl leading-tight md:text-6xl">
              Collect
              <br />
              <span className="italic text-[#a46d42]">Moments,</span>
              <br />
              Not Just Things.
            </h2>
          </div>

          <div className="md:pl-16">
            <p className="max-w-md text-sm leading-8 text-[#777168]">
              Summer isn't just a season. It's a feeling. The warmth of the
              afternoon sun, a little extra time for yourself and the simple
              pleasures that make life beautiful.
            </p>

            <Link
              href="/"
              className="group mt-9 inline-flex items-center gap-4 border-b border-[#a46d42] pb-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#a46d42]"
            >
              Back to Home
              <ArrowUpRight
                size={15}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
