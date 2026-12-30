import Link from "next/link";

export default function Hero() {
  return (
    <section className="overflow-hidden bg-[#eae7dc]">
      <div className="mx-auto grid max-w-[1500px] md:min-h-[720px] md:grid-cols-2">
        {/* Left Content */}
        <div className="flex flex-col justify-center px-7 py-20 md:px-12 lg:px-20 xl:px-24">
          {/* Small Label */}
          <div className="flex items-center gap-3 animate__animated animate__fadeInDown">
            <span className="h-px w-10 bg-[#a46d42]" />

            <p className="text-[10px] font-semibold uppercase tracking-[4px] text-[#a46d42]">
              The Art of Summer Living
            </p>
          </div>

          {/* Heading */}
          <h1 className="mt-9 font-serif text-[58px] leading-[1.04] tracking-[-2px] text-[#282821] sm:text-7xl lg:text-[82px] xl:text-[92px] animate__animated animate__fadeInUp">
            Summer looks
            <span className="block italic text-[#a46d42]">good on you.</span>
          </h1>

          {/* Description */}
          <p className="mt-8 max-w-md text-sm leading-8 text-[#77756c] sm:text-base animate__animated animate__fadeInUp animate__delay-1s">
            A little sunshine, a little style, and everything you need to make
            this season unforgettable. Discover our thoughtfully curated summer
            collection.
          </p>

          {/* Buttons */}
          <div className="mt-10 flex flex-wrap items-center gap-7 animate__animated animate__fadeInUp animate__delay-1s">
            <Link
              href="/products"
              className="group inline-flex items-center gap-8 bg-[#282821] px-8 py-5 text-[10px] font-semibold uppercase tracking-[2px] text-white transition-all duration-300 hover:bg-[#a46d42]"
            >
              Explore Collection
              <span className="text-lg transition-transform duration-300 group-hover:translate-x-2">
                ↗
              </span>
            </Link>

            <Link
              href="/products"
              className="group inline-flex items-center gap-3 border-b border-[#a49f91] pb-2 text-[10px] font-semibold uppercase tracking-[2px] text-[#55544c] transition hover:border-[#a46d42] hover:text-[#a46d42]"
            >
              Discover More
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </Link>
          </div>

          {/* Bottom Information */}
          <div className="mt-16 flex flex-wrap items-center gap-10 border-t border-[#d5d0c3] pt-8 animate__animated animate__fadeInUp animate__delay-2s">
            <div>
              <h3 className="font-serif text-3xl text-[#282821]">50%</h3>

              <p className="mt-2 text-[9px] uppercase tracking-[2px] text-[#99968c]">
                Summer Offers
              </p>
            </div>

            <div className="h-10 w-px bg-[#d5d0c3]" />

            <div>
              <h3 className="font-serif text-3xl text-[#282821]">06+</h3>

              <p className="mt-2 text-[9px] uppercase tracking-[2px] text-[#99968c]">
                Curated Pieces
              </p>
            </div>

            <div className="h-10 w-px bg-[#d5d0c3]" />

            <div>
              <h3 className="font-serif text-3xl text-[#282821]">2026</h3>

              <p className="mt-2 text-[9px] uppercase tracking-[2px] text-[#99968c]">
                Summer Edition
              </p>
            </div>
          </div>
        </div>

        {/* Right Editorial Image */}
        <div className="relative min-h-[480px] overflow-hidden md:min-h-full animate__animated animate__fadeInRight">
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=1400&q=90"
            className="absolute inset-0 h-full w-full object-cover object-center"
          >
            <source src="/videos/hero-runway.mp4" type="video/mp4" />
          </video>

          <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />

          {/* Image Caption */}
          <div className="absolute bottom-10 left-8 text-white sm:bottom-14 sm:left-12 animate__animated animate__fadeInUp animate__delay-1s">
            <p className="text-[9px] font-medium uppercase tracking-[4px] text-white/75">
              SunCart / Summer 2026
            </p>

            <h2 className="mt-4 font-serif text-4xl italic sm:text-5xl">
              A season of sunshine.
            </h2>

            <div className="mt-5 h-px w-16 bg-white/70" />
          </div>

          {/* Floating Offer Card */}
          <div className="absolute right-5 top-8 bg-[#faf9f5] px-6 py-6 shadow-xl sm:right-10 sm:top-12 sm:px-8 animate__animated animate__fadeInDown animate__delay-1s">
            <p className="text-[9px] font-semibold uppercase tracking-[3px] text-[#a46d42]">
              The Summer Sale
            </p>

            <h3 className="mt-3 font-serif text-4xl text-[#282821]">50% OFF</h3>

            <p className="mt-2 text-[10px] text-[#99968c]">
              A little something for you.
            </p>
          </div>

          {/* Decorative Circle */}
          <div className="absolute bottom-10 right-8 hidden h-20 w-20 items-center justify-center rounded-full border border-white/50 text-3xl text-white md:flex animate__animated animate__fadeIn animate__delay-2s">
            ☼
          </div>
        </div>
      </div>
    </section>
  );
}
