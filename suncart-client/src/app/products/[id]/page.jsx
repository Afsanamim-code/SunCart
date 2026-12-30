"use client";

import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import {
  Star,
  ArrowLeft,
  ArrowUpRight,
  ShieldCheck,
  Package,
} from "lucide-react";

import { authClient } from "@/lib/auth-client";
import products from "@/data/products";

export default function ProductDetailsPage() {
  const params = useParams();
  const router = useRouter();

  const { data: session, isPending } = authClient.useSession();

  const user = session?.user;

  // Find product using URL ID
  const product = products.find(
    (item) => String(item.id) === String(params.id)
  );

  // Protect Product Details Page
  useEffect(() => {
    if (!isPending && !user) {
      const callbackURL = `/products/${params.id}`;

      router.replace(
        `/login?callbackURL=${encodeURIComponent(callbackURL)}`
      );
    }
  }, [isPending, user, router, params.id]);

  // Loading State
  if (isPending || !user) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#faf8f4]">
        <p className="font-serif text-xl italic text-[#a46d42]">
          Loading product...
        </p>
      </main>
    );
  }

  // Product Not Found
  if (!product) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-[#faf8f4] px-5 text-center">
        <h1 className="font-serif text-5xl text-[#292720]">
          Product Not Found
        </h1>

        <p className="mt-4 text-sm text-[#858078]">
          Sorry, this product is not available.
        </p>

        <Link
          href="/products"
          className="mt-8 inline-flex items-center gap-3 bg-[#a46d42] px-7 py-4 text-xs font-semibold uppercase tracking-widest text-white transition hover:bg-[#875633]"
        >
          <ArrowLeft size={15} />
          Back to Products
        </Link>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#faf8f4] text-[#292720]">

      {/* Breadcrumb */}

      <section className="mx-auto max-w-7xl px-5 pt-10 md:px-8">
        <Link
          href="/products"
          className="inline-flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#a46d42] transition hover:gap-5"
        >
          <ArrowLeft size={15} />
          Back to Collection
        </Link>
      </section>

      {/* Product Details */}

      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-12 md:grid-cols-2 md:gap-20 md:px-8 md:py-20">

        {/* Product Image */}

        <div className="relative">

          <div className="relative aspect-[4/5] overflow-hidden bg-[#eee9df]">

            <Image
              src={product.image}
              alt={product.name}
              fill
              unoptimized
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />

            {product.badge && (
              <span className="absolute left-5 top-5 bg-[#faf8f4] px-4 py-3 text-[9px] font-semibold uppercase tracking-widest text-[#a46d42]">
                {product.badge}
              </span>
            )}

          </div>

          <p className="mt-4 text-center text-[9px] uppercase tracking-[0.25em] text-[#a49b90]">
            SUNCART / SUMMER COLLECTION
          </p>

        </div>

        {/* Product Information */}

        <div className="flex flex-col justify-center">

          <div className="mb-6 flex items-center gap-3">

            <span className="h-px w-10 bg-[#a46d42]" />

            <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#a46d42]">
              {product.category}
            </p>

          </div>

          {/* Product Name */}

          <h1 className="font-serif text-5xl leading-tight md:text-6xl">
            {product.name}
          </h1>

          {/* Brand */}

          <p className="mt-5 text-xs uppercase tracking-[0.2em] text-[#858078]">
            By {product.brand}
          </p>

          {/* Rating */}

          <div className="mt-7 flex items-center gap-3">

            <div className="flex items-center gap-1 text-[#b58a50]">

              <Star size={16} fill="#b58a50" />

              <span className="text-sm font-semibold">
                {product.rating}
              </span>

            </div>

            <span className="text-xs text-[#a49b90]">
              Customer Rating
            </span>

          </div>

          {/* Price */}

          <div className="mt-8 flex items-center gap-4">

            <span className="text-3xl font-semibold">
              ৳{product.price}
            </span>

            {product.oldPrice && (
              <span className="text-lg text-[#aaa197] line-through">
                ৳{product.oldPrice}
              </span>
            )}

          </div>

          <div className="my-8 h-px bg-[#e8e2d9]" />

          {/* Description */}

          <div>

            <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#a46d42]">
              Product Description
            </p>

            <p className="max-w-lg text-sm leading-8 text-[#777168]">
              {product.description}
            </p>

          </div>

          {/* Stock */}

          <div className="mt-8 flex items-center gap-3">

            <Package size={17} className="text-[#a46d42]" />

            <p className="text-xs text-[#777168]">
              {product.stock > 0
                ? `${product.stock} pieces available`
                : "Currently out of stock"}
            </p>

          </div>

          {/* Product Information */}

          <div className="mt-8 border-y border-[#e8e2d9] py-5">

            <div className="flex items-center gap-3">

              <ShieldCheck size={18} className="text-[#a46d42]" />

              <p className="text-[10px] uppercase tracking-[0.15em] text-[#777168]">
                Carefully selected summer essentials
              </p>

            </div>

          </div>

          {/* Back to Products */}

          <Link
            href="/products"
            className="group mt-9 flex items-center justify-center gap-4 bg-[#a46d42] px-8 py-5 text-[10px] font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-[#875633]"
          >
            Explore More Products

            <ArrowUpRight
              size={16}
              className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
            />

          </Link>

        </div>

      </section>

    </main>
  );
}