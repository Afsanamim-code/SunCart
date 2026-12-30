


import Link from "next/link";
import products from "@/data/products.json";

export default function PopularProducts() {
  const popularProducts = products.slice(0, 3);

  return (
    <section className="bg-[#faf9f5] px-6 py-24 sm:px-10 md:px-16 lg:px-24">
      <div className="mx-auto max-w-[1500px]">

        {/* Section Heading */}
        <div className="mb-14 grid gap-8 border-b border-[#e8e5dc] pb-10 md:grid-cols-2 md:items-end">

          <div className="animate__animated animate__fadeInUp">
            <p className="flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[4px] text-[#a46d42]">
              <span className="h-px w-8 bg-[#a46d42]" />
              Customer Favorites
            </p>

            <h2 className="mt-6 font-serif text-5xl tracking-tight text-[#282821] sm:text-6xl">
              Popular This
              <span className="italic text-[#a46d42]"> Summer.</span>
            </h2>
          </div>

          <div className="animate__animated animate__fadeInUp animate__delay-1s md:justify-self-end md:text-right">
            <p className="max-w-md text-sm leading-8 text-[#88867d]">
              A selection of summer favorites worth discovering.
              Thoughtfully chosen for brighter days and better moments.
            </p>

            <Link
              href="/products"
              className="group mt-6 inline-flex items-center gap-4 border-b border-[#a46d42] pb-2 text-[10px] font-semibold uppercase tracking-[2px] text-[#a46d42] transition hover:text-[#282821]"
            >
              Explore All Products

              <span className="text-base transition-transform duration-300 group-hover:translate-x-2">
                →
              </span>
            </Link>
          </div>

        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">

          {popularProducts.map((product, index) => (

            <article
              key={product.id}
              className={`group animate__animated animate__fadeInUp ${
                index === 0
                  ? ""
                  : index === 1
                    ? "animate__delay-1s"
                    : "animate__delay-2s"
              }`}
              style={{
                animationDuration: "0.9s",
                animationFillMode: "both",
              }}
            >

              {/* Product Image */}
              <Link
                href={`/products/${product.id}`}
                className="relative block aspect-[4/5] overflow-hidden bg-[#eeece5]"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-1000 ease-out group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-black/0 transition duration-500 group-hover:bg-black/5" />

                <span className="absolute left-5 top-5 bg-[#faf9f5] px-4 py-2 text-[9px] font-semibold uppercase tracking-[1.5px] text-[#a46d42]">
                  Customer Favorite
                </span>

                <span className="absolute bottom-5 right-5 flex h-12 w-12 translate-y-3 items-center justify-center rounded-full bg-[#faf9f5] text-xl text-[#282821] opacity-0 shadow-sm transition duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  ↗
                </span>
              </Link>

              {/* Product Information */}
              <div className="pt-6">

                <div className="flex items-center justify-between">
                  <p className="text-[9px] font-semibold uppercase tracking-[2px] text-[#a49f91]">
                    {product.brand}
                  </p>

                  <p className="text-xs text-[#a46d42]">
                    ★ {product.rating}
                  </p>
                </div>

                <div className="mt-3 flex items-start justify-between gap-4">

                  <div>
                    <h3 className="font-serif text-xl text-[#282821] transition duration-300 group-hover:text-[#a46d42]">
                      {product.name}
                    </h3>

                    <p className="mt-2 text-[10px] uppercase tracking-[1.5px] text-[#99968c]">
                      {product.category}
                    </p>
                  </div>

                  <p className="shrink-0 font-serif text-xl text-[#282821]">
                    ${product.price}
                  </p>

                </div>

                <Link
                  href={`/products/${product.id}`}
                  className="mt-6 flex items-center justify-between border-b border-[#dedbd1] py-3 text-[9px] font-semibold uppercase tracking-[2px] text-[#282821] transition duration-300 hover:border-[#a46d42] hover:text-[#a46d42]"
                >
                  View Details

                  <span className="text-base transition-transform duration-300 group-hover:translate-x-2">
                    →
                  </span>
                </Link>

              </div>

            </article>

          ))}

        </div>

        {/* Bottom Editorial Note */}
        <div className="mt-20 flex flex-col items-center justify-between gap-5 border-t border-[#e8e5dc] pt-8 sm:flex-row animate__animated animate__fadeInUp animate__delay-2s">

          <p className="font-serif text-lg italic text-[#88867d]">
            Find something beautiful for your summer.
          </p>

          <Link
            href="/products"
            className="text-[10px] font-semibold uppercase tracking-[2px] text-[#a46d42] transition hover:text-[#282821]"
          >
            Discover the Collection →
          </Link>

        </div>

      </div>
    </section>
  );
}
