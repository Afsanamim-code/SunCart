  
import Link from "next/link";

const categories = [
  {
    name: "Fashion",
    subtitle: "Dress like it's summer.",
    description: "THE SUMMER WARDROBE",
    image:
      "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=1000&q=90",
    number: "01",
    position: "center 30%",
  },
  {
    name: "Skincare",
    subtitle: "A little sunshine, a lot of glow.",
    description: "YOUR DAILY GLOW",
    image:
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=1000&q=90",
    number: "02",
    position: "center",
  },
  {
    name: "Accessories",
    subtitle: "Details make the difference.",
    description: "THE FINISHING TOUCH",
    image:
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=1000&q=90",
    number: "03",
    position: "center",
  },
  {
    name: "Beachwear",
    subtitle: "Find your summer escape.",
    description: "MADE FOR THE COAST",
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1000&q=90",
    number: "04",
    position: "center",
  },
];

function CategoryCard({ category }) {
  return (
    <Link
      href={`/products?category=${encodeURIComponent(category.name)}`}
      className="category-card group relative block h-[420px] w-[290px] shrink-0 overflow-hidden rounded-[20px] bg-[#ded6ca] sm:h-[470px] sm:w-[340px] lg:h-[490px] lg:w-[360px]"
    >
      {/* Image */}
      <div
        className="absolute inset-0 bg-cover transition-transform duration-1000 ease-out group-hover:scale-110"
        style={{
          backgroundImage: `url(${category.image})`,
          backgroundPosition: category.position,
        }}
      />

      {/* Image Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#171613]/85 via-[#171613]/10 to-black/10 transition-opacity duration-500 group-hover:from-[#171613]/90" />

      {/* Top Information */}
      <div className="absolute inset-x-0 top-0 flex items-center justify-between p-6 sm:p-7">
        <span className="text-[10px] font-semibold tracking-[0.25em] text-white/80">
          {category.description}
        </span>

        <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/50 text-sm text-white backdrop-blur-md transition-all duration-500 group-hover:rotate-45 group-hover:border-white group-hover:bg-white group-hover:text-[#29251f]">
          ↗
        </span>
      </div>

      {/* Bottom Content */}
      <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
        <div className="mb-3 flex items-center gap-3">
          <span className="h-px w-8 bg-[#e8b994]" />
          <span className="text-[10px] font-medium tracking-[0.2em] text-white/70">
            COLLECTION {category.number}
          </span>
        </div>

        <h3 className="font-serif text-4xl text-white sm:text-5xl">
          {category.name}
        </h3>

        <p className="mt-3 text-sm text-white/75">
          {category.subtitle}
        </p>

        <div className="mt-7 flex items-center justify-between border-t border-white/30 pt-5">
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-white">
            Discover Collection
          </span>

          <span className="text-xl text-white transition-transform duration-300 group-hover:translate-x-2">
            →
          </span>
        </div>
      </div>
    </Link>
  );
}

export default function CategorySection() {
  // Duplicate the cards to create an infinite slider
  const sliderCategories = [...categories, ...categories];

  return (
    <section className="overflow-hidden bg-[#faf8f4] py-20 sm:py-24 lg:py-28">

      {/* Section Header */}
      <div className="mx-auto mb-12 max-w-7xl px-5 sm:px-8 lg:mb-16 lg:px-10">
        <div className="flex flex-col justify-between gap-7 md:flex-row md:items-end">

          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[#b8754b]" />

              <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#b8754b]">
                Curated For Sunny Days
              </p>
            </div>

            <h2 className="mt-5 max-w-2xl font-serif text-4xl leading-[1.15] text-[#29251f] sm:text-5xl lg:text-6xl">
              A Summer of
              <br />
              <span className="italic text-[#b8754b]">
                Beautiful Things.
              </span>
            </h2>

            <p className="mt-5 max-w-md text-sm leading-7 text-[#81796f] sm:text-base">
              Explore thoughtfully selected essentials that bring a little
              more sunshine into your everyday life.
            </p>
          </div>

          <Link
            href="/products"
            className="group flex w-fit items-center gap-4 border-b border-[#29251f]/30 pb-3 text-xs font-bold uppercase tracking-[0.16em] text-[#29251f] transition-colors hover:border-[#b8754b] hover:text-[#b8754b]"
          >
            Explore Everything

            <span className="text-lg transition-transform duration-300 group-hover:translate-x-2">
              →
            </span>
          </Link>

        </div>
      </div>

      {/* Infinite Category Slider */}
      <div className="category-slider-wrapper relative">

        {/* Left Fade */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-[#faf8f4] to-transparent sm:w-16 lg:w-24" />

        {/* Right Fade */}
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-[#faf8f4] to-transparent sm:w-16 lg:w-24" />

        <div className="category-slider flex w-max gap-5 px-5">
          {sliderCategories.map((category, index) => (
            <CategoryCard
              key={`${category.name}-${index}`}
              category={category}
            />
          ))}
        </div>
      </div>

      {/* Bottom Note */}
      <div className="mx-auto mt-10 flex max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#a49a8d]">
          FIND YOUR SUMMER ESSENTIALS
        </p>

        <p className="text-xs text-[#a49a8d]">
          Made for sunny moments.
        </p>
      </div>

    </section>
  );
}