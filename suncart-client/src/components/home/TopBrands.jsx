// const brands = [
//   {
//     name: "SunShade",
//     category: "Premium Eyewear",
//     icon: "🕶️",
//   },
//   {
//     name: "GlowCare",
//     category: "Beauty & Skincare",
//     icon: "🌸",
//   },
//   {
//     name: "SummerVibe",
//     category: "Summer Fashion",
//     icon: "👗",
//   },
//   {
//     name: "Coastal",
//     category: "Lifestyle Essentials",
//     icon: "🌴",
//   },
// ];

// export default function TopBrands() {
//   return (
//     <section className="section-padding bg-[#fff5e9]">

//       <div className="container-custom">

//         <div className="mb-12 text-center">

//           <p className="font-bold uppercase tracking-widest text-orange-500">
//             Our Selection
//           </p>

//           <h2 className="mt-3 text-3xl font-black sm:text-4xl">
//             Brands We Love
//           </h2>

//         </div>

//         <div className="grid grid-cols-2 gap-5 lg:grid-cols-4">

//           {brands.map((brand) => (

//             <div
//               key={brand.name}
//               className="rounded-3xl border border-orange-100 bg-white p-7 text-center transition hover:-translate-y-2 hover:shadow-lg"
//             >

//               <div className="text-4xl">
//                 {brand.icon}
//               </div>

//               <h3 className="mt-5 text-xl font-black">
//                 {brand.name}
//               </h3>

//               <p className="mt-2 text-sm text-gray-500">
//                 {brand.category}
//               </p>

//             </div>

//           ))}

//         </div>

//       </div>

//     </section>
//   );
// }


// const brands = [
//   {
//     name: "SunShade",
//     category: "Premium Eyewear",
//     icon: "🕶️",
//     number: "01",
//   },
//   {
//     name: "GlowCare",
//     category: "Beauty & Skincare",
//     icon: "🌸",
//     number: "02",
//   },
//   {
//     name: "SummerVibe",
//     category: "Summer Fashion",
//     icon: "👗",
//     number: "03",
//   },
//   {
//     name: "Coastal",
//     category: "Lifestyle Essentials",
//     icon: "🌴",
//     number: "04",
//   },
// ];

// export default function TopBrands() {
//   return (
//     <section className="bg-[#faf9f5] px-6 py-24 sm:px-10 md:px-16 lg:px-24">
//       <div className="mx-auto max-w-[1500px]">

//         {/* Section Heading */}
//         <div className="mb-14 flex flex-col justify-between gap-8 border-b border-[#e8e5dc] pb-10 md:flex-row md:items-end">

//           <div>
//             <p className="flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[4px] text-[#a46d42]">
//               <span className="h-px w-8 bg-[#a46d42]" />
//               Carefully Curated
//             </p>

//             <h2 className="mt-6 font-serif text-5xl tracking-tight text-[#282821] sm:text-6xl">
//               Brands We
//               <span className="italic text-[#a46d42]"> Love.</span>
//             </h2>
//           </div>

//           <p className="max-w-md text-sm leading-8 text-[#88867d] md:text-right">
//             Discover the names behind your summer favorites.
//             A thoughtful selection of brands bringing quality,
//             style and personality to everyday essentials.
//           </p>

//         </div>

//         {/* Brand Grid */}
//         <div className="grid grid-cols-1 border-l border-t border-[#e8e5dc] sm:grid-cols-2 lg:grid-cols-4">

//           {brands.map((brand, index) => (

//             <article
//               key={brand.name}
//               className="group relative overflow-hidden border-b border-r border-[#e8e5dc] px-7 py-10 transition duration-500 hover:bg-[#eae7dc] sm:px-8 sm:py-12"
//             >

//               {/* Number */}
//               <div className="flex items-center justify-between">

//                 <span className="text-[10px] font-semibold tracking-[2px] text-[#a49f91]">
//                   / {brand.number}
//                 </span>

//                 <span className="text-[10px] uppercase tracking-[2px] text-[#a46d42]">
//                   Featured
//                 </span>

//               </div>

//               {/* Brand Icon */}
//               <div className="mt-12 flex h-20 w-20 items-center justify-center rounded-full border border-[#e5dfd2] bg-white/60 text-4xl transition duration-500 group-hover:rotate-6 group-hover:scale-110 group-hover:border-[#a46d42]">
//                 {brand.icon}
//               </div>

//               {/* Brand Information */}
//               <div className="mt-9">

//                 <h3 className="font-serif text-2xl text-[#282821] transition duration-300 group-hover:text-[#a46d42]">
//                   {brand.name}
//                 </h3>

//                 <p className="mt-3 text-[10px] font-medium uppercase tracking-[1.8px] text-[#99968c]">
//                   {brand.category}
//                 </p>

//               </div>

//               {/* Bottom Decoration */}
//               <div className="mt-10 flex items-center justify-between border-t border-[#e8e5dc] pt-5">

//                 <span className="text-[9px] uppercase tracking-[2px] text-[#a49f91]">
//                   SunCart Selection
//                 </span>

//                 <span className="text-lg text-[#a46d42] transition-transform duration-300 group-hover:translate-x-2">
//                   →
//                 </span>

//               </div>

//               {/* Background Decoration */}
//               <span className="pointer-events-none absolute -bottom-10 -right-5 font-serif text-8xl text-[#a46d42]/[0.04] transition duration-500 group-hover:text-[#a46d42]/[0.10]">
//                 {brand.number}
//               </span>

//             </article>

//           ))}

//         </div>

//         {/* Bottom Message */}
//         <div className="mt-10 flex flex-col items-center justify-between gap-4 sm:flex-row">

//           <p className="font-serif text-lg italic text-[#88867d]">
//             Good brands. Better summer moments.
//           </p>

//           <p className="text-[9px] font-semibold uppercase tracking-[2px] text-[#a46d42]">
//             Four Categories · One Summer Destination
//           </p>

//         </div>

//       </div>
//     </section>
//   );
// }



// const brands = [
//   {
//     number: "01",
//     name: "SunShade",
//     category: "EYEWEAR & SUN PROTECTION",
//     description: "See the sunshine differently.",
//     initial: "S",
//   },
//   {
//     number: "02",
//     name: "GlowCare",
//     category: "BEAUTY & SKINCARE",
//     description: "A little glow goes a long way.",
//     initial: "G",
//   },
//   {
//     number: "03",
//     name: "SummerVibe",
//     category: "SUMMER FASHION",
//     description: "Made for days worth remembering.",
//     initial: "V",
//   },
//   {
//     number: "04",
//     name: "Coastal",
//     category: "LIFESTYLE ESSENTIALS",
//     description: "Bring the coast a little closer.",
//     initial: "C",
//   },
// ];

// export default function TopBrands() {
//   return (
//     <section className="overflow-hidden bg-[#faf9f5] px-5 py-24 sm:px-8 lg:px-16 lg:py-32">
//       <div className="mx-auto max-w-[1450px]">

//         {/* Section Header */}
//         <div className="mb-16 flex flex-col justify-between gap-8 border-b border-[#282821]/15 pb-10 md:flex-row md:items-end lg:mb-20">
//           <div>
//             <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.35em] text-[#a46d42]">
//               The SunCart Edit — 04
//             </p>

//             <h2 className="max-w-3xl font-serif text-5xl leading-[1.05] tracking-tight text-[#282821] sm:text-6xl lg:text-8xl">
//               Good taste.
//               <br />
//               <span className="font-light italic text-[#a46d42]">
//                 Great brands.
//               </span>
//             </h2>
//           </div>

//           <p className="max-w-sm pb-2 text-sm leading-7 text-[#77756d]">
//             A thoughtful collection of brands bringing together effortless
//             style, everyday essentials, and everything we love about summer.
//           </p>
//         </div>

//         {/* Brand List */}
//         <div className="grid grid-cols-1 gap-0 lg:grid-cols-[0.8fr_1.2fr]">

//           {/* Left Editorial Panel */}
//           <div className="relative flex min-h-[350px] flex-col justify-between overflow-hidden bg-[#eae7dc] p-8 sm:p-12 lg:min-h-[520px] lg:p-14">
//             <div>
//               <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#a46d42]">
//                 Carefully Selected
//               </span>

//               <h3 className="mt-8 max-w-sm font-serif text-4xl leading-tight text-[#282821] sm:text-5xl">
//                 Less, but
//                 <br />
//                 <span className="italic">better.</span>
//               </h3>

//               <p className="mt-5 max-w-xs text-sm leading-7 text-[#77756d]">
//                 We believe the best things aren't about having more. They're
//                 about choosing things that make every day feel special.
//               </p>
//             </div>

//             <div className="relative mt-14 flex items-end justify-between">
//               <span className="text-[10px] uppercase tracking-[0.25em] text-[#77756d]">
//                 The Summer Collection
//               </span>

//               <span className="font-serif text-7xl font-light italic text-[#a46d42]/50 sm:text-8xl">
//                 S.
//               </span>
//             </div>

//             <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full border border-[#a46d42]/15" />
//             <div className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full border border-[#a46d42]/20" />
//           </div>

//           {/* Right Brand Directory */}
//           <div className="flex flex-col justify-center px-1 sm:px-8 lg:px-12">
//             {brands.map((brand) => (
//               <div
//                 key={brand.number}
//                 className="group relative flex items-center justify-between gap-5 border-b border-[#282821]/15 py-8 transition-all duration-500 hover:px-4 sm:py-10"
//               >
//                 <div className="flex items-center gap-5 sm:gap-8">
//                   <span className="text-[10px] tracking-widest text-[#a46d42]">
//                     {brand.number}
//                   </span>

//                   <div>
//                     <p className="mb-2 text-[9px] font-medium tracking-[0.2em] text-[#8a887f]">
//                       {brand.category}
//                     </p>

//                     <h3 className="font-serif text-3xl text-[#282821] transition-colors duration-300 group-hover:text-[#a46d42] sm:text-4xl lg:text-5xl">
//                       {brand.name}
//                     </h3>

//                     <p className="mt-2 text-xs text-[#858278]">
//                       {brand.description}
//                     </p>
//                   </div>
//                 </div>

//                 <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#282821]/15 transition-all duration-500 group-hover:border-[#a46d42] group-hover:bg-[#a46d42] sm:h-14 sm:w-14">
//                   <span className="font-serif text-xl italic text-[#a46d42] transition-colors duration-300 group-hover:text-white">
//                     {brand.initial}
//                   </span>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* Bottom Note */}
//         <div className="mt-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
//           <p className="text-[10px] uppercase tracking-[0.25em] text-[#8a887f]">
//             Curated for your everyday summer
//           </p>

//           <p className="font-serif text-xl italic text-[#a46d42]">
//             Find your kind of sunshine.
//           </p>
//         </div>
//       </div>
//     </section>
//   );
// }



// const brands = [
//   {
//     name: "SunShade",
//     category: "Premium Eyewear",
//     icon: "🕶️",
//     number: "01",
//   },
//   {
//     name: "GlowCare",
//     category: "Beauty & Skincare",
//     icon: "🌸",
//     number: "02",
//   },
//   {
//     name: "SummerVibe",
//     category: "Summer Fashion",
//     icon: "👗",
//     number: "03",
//   },
//   {
//     name: "Coastal",
//     category: "Lifestyle Essentials",
//     icon: "🌴",
//     number: "04",
//   },
// ];

// export default function TopBrands() {
//   return (
//     <section className="bg-[#faf6ef] py-24 sm:py-28">
//       <div className="container-custom">

//         {/* Section Heading */}
//         <div className="mb-16 flex flex-col items-center text-center">

//           <span className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#a46d42]">
//             Curated for your summer
//           </span>

//           <h2 className="mt-5 font-serif text-4xl font-medium tracking-tight text-[#29251f] sm:text-5xl">
//             Brands We <span className="italic text-[#a46d42]">Love</span>
//           </h2>

//           <p className="mt-5 max-w-md text-sm leading-7 text-[#81786e] sm:text-base">
//             Discover the names behind your favorite summer essentials,
//             carefully selected to make every moment special.
//           </p>

//           <div className="mt-7 h-px w-16 bg-[#b88a63]" />
//         </div>

//         {/* Brand Cards */}
//         <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">

//           {brands.map((brand) => (
//             <div
//               key={brand.name}
//               className="group relative overflow-hidden border border-[#e9dfd2] bg-[#fffdf9] px-7 py-10 text-center transition-all duration-500 hover:-translate-y-2 hover:border-[#c7a17d] hover:shadow-[0_20px_45px_rgba(80,55,30,0.08)]"
//             >

//               <span className="absolute right-5 top-5 text-[10px] tracking-widest text-[#b9a997]">
//                 {brand.number}
//               </span>

//               <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#f5eee4] text-4xl transition-transform duration-500 group-hover:scale-110">
//                 {brand.icon}
//               </div>

//               <h3 className="mt-7 font-serif text-2xl text-[#302a24]">
//                 {brand.name}
//               </h3>

//               <p className="mt-2 text-[10px] font-medium uppercase tracking-[0.2em] text-[#a46d42]">
//                 {brand.category}
//               </p>

//               <div className="mx-auto mt-7 h-px w-8 bg-[#d8c3ad] transition-all duration-500 group-hover:w-16" />

//             </div>
//           ))}

//         </div>

//         {/* Bottom Text */}
//         <p className="mt-12 text-center text-xs tracking-wide text-[#938679]">
//           A little sunshine, a little style, a lot of summer.
//         </p>

//       </div>
//     </section>
//   );
// }


const brands = [
  {
    name: "SunShade",
    category: "Premium Eyewear",
    number: "01",
    icon: "✳",
    description: "See the sunshine differently.",
  },
  {
    name: "GlowCare",
    category: "Beauty & Skincare",
    number: "02",
    icon: "✿",
    description: "Your everyday glow ritual.",
  },
  {
    name: "SummerVibe",
    category: "Summer Fashion",
    number: "03",
    icon: "✧",
    description: "Made for effortless summer style.",
  },
  {
    name: "Coastal",
    category: "Lifestyle Essentials",
    number: "04",
    icon: "〰",
    description: "Bring the coast a little closer.",
  },
];

export default function TopBrands() {
  return (
    <section className="overflow-hidden bg-[#f5f0e8] py-24 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

        {/* Section Header */}
        <div className="mb-14 flex flex-col justify-between gap-6 md:mb-16 md:flex-row md:items-end">

          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[#a46d42]" />

              <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#a46d42]">
                The Names We Love
              </p>
            </div>

            <h2 className="mt-5 font-serif text-4xl leading-tight text-[#29251f] sm:text-5xl lg:text-6xl">
              A Few of Our
              <br />
              <span className="italic text-[#a46d42]">
                Favourite Things.
              </span>
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-7 text-[#81796f] sm:text-base">
            From everyday essentials to little summer luxuries,
            discover the brands that make every sunny day better.
          </p>

        </div>

        {/* Brand Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">

          {brands.map((brand) => (
            <div
              key={brand.name}
              className="group relative flex min-h-[290px] flex-col justify-between overflow-hidden border border-[#e5dace] bg-[#faf8f4] p-7 transition-all duration-500 hover:-translate-y-2 hover:border-[#b99575] hover:shadow-[0_20px_45px_rgba(70,50,30,0.07)] sm:p-8"
            >

              {/* Decorative Background */}
              <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full border border-[#e8ddd0] transition-transform duration-700 group-hover:scale-150" />

              {/* Top */}
              <div className="relative flex items-center justify-between">
                <span className="text-[10px] font-semibold tracking-[0.25em] text-[#a49a8d]">
                  BRAND / {brand.number}
                </span>

                <span className="text-sm text-[#a46d42]">
                  ↗
                </span>
              </div>

              {/* Center */}
              <div className="relative py-8 text-center">

                <span className="inline-flex h-20 w-20 items-center justify-center rounded-full border border-[#e7d9c8] bg-[#f3ece2] font-serif text-4xl text-[#a46d42] transition-all duration-500 group-hover:rotate-12 group-hover:scale-110">
                  {brand.icon}
                </span>

                <h3 className="mt-6 font-serif text-3xl text-[#29251f]">
                  {brand.name}
                </h3>

                <p className="mt-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#a46d42]">
                  {brand.category}
                </p>

              </div>

              {/* Bottom */}
              <div className="relative border-t border-[#e8ded2] pt-5">
                <p className="text-center text-xs text-[#81796f]">
                  {brand.description}
                </p>
              </div>

            </div>
          ))}

        </div>

        {/* Bottom Note */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#e4d9cc] pt-7 sm:flex-row">

          <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#a49a8d]">
            GOOD BRANDS. BEAUTIFUL SUMMERS.
          </p>

          <p className="font-serif text-sm italic text-[#a46d42]">
            A little something for everyone.
          </p>

        </div>

      </div>
    </section>
  );
}