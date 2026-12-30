
"use client";

import { useEffect, useRef, useState } from "react";

const tips = [
  {
    number: "01",
    icon: "💧",
    title: "Stay Hydrated",
    description:
      "Keep yourself refreshed throughout the day. Drink plenty of water and enjoy fresh summer drinks.",
    label: "Daily Wellness",
  },
  {
    number: "02",
    icon: "☀️",
    title: "Protect Your Skin",
    description:
      "Make sunscreen your everyday essential. Protect your skin and enjoy the sunshine responsibly.",
    label: "Skin Protection",
  },
  {
    number: "03",
    icon: "🥗",
    title: "Eat Fresh",
    description:
      "Embrace seasonal fruits, fresh vegetables and lighter meals to feel your best this summer.",
    label: "Healthy Living",
  },
];

export default function SummerCare() {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="bg-[#eae7dc] px-6 py-24 sm:px-10 md:px-16 lg:px-24"
    >
      <div className="mx-auto max-w-[1500px]">
        {/* Section Heading */}
        <div
          className={`mx-auto mb-16 max-w-2xl text-center transition-all duration-1000 ease-out ${
            isVisible
              ? "translate-y-0 opacity-100"
              : "translate-y-10 opacity-0"
          }`}
        >
          <div className="flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-[#a46d42]" />

            <p className="text-[10px] font-semibold uppercase tracking-[4px] text-[#a46d42]">
              Live Your Best Summer
            </p>

            <span className="h-px w-8 bg-[#a46d42]" />
          </div>

          <h2 className="mt-7 font-serif text-5xl leading-tight tracking-tight text-[#282821] sm:text-6xl">
            A Little Summer
            <br />
            <span className="italic text-[#a46d42]">
              Self Care.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-lg text-sm leading-8 text-[#77756c]">
            Beautiful summers begin with little everyday habits.
            Take care of yourself, embrace the sunshine and make
            every moment count.
          </p>
        </div>

        {/* Care Tips */}
        <div className="grid gap-6 md:grid-cols-3">
          {tips.map((tip, index) => (
            <article
              key={tip.number}
              className={`group relative overflow-hidden border border-[#ddd7c9] bg-[#faf9f5] p-8 transition-all duration-700 ease-out hover:-translate-y-2 hover:shadow-xl hover:shadow-[#282821]/5 sm:p-10 ${
                isVisible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-12 opacity-0"
              }`}
              style={{
                transitionDelay: isVisible
                  ? `${300 + index * 200}ms`
                  : "0ms",
              }}
            >
              {/* Background Number */}
              <span className="pointer-events-none absolute -right-2 -top-8 font-serif text-[130px] leading-none text-[#a46d42]/[0.06] transition duration-500 group-hover:text-[#a46d42]/[0.12]">
                {tip.number}
              </span>

              {/* Top Information */}
              <div className="relative flex items-center justify-between">
                <span className="text-[10px] font-semibold uppercase tracking-[2px] text-[#a46d42]">
                  {tip.label}
                </span>

                <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[#e5dfd2] text-2xl transition duration-500 group-hover:scale-110 group-hover:border-[#a46d42] group-hover:bg-[#a46d42]/10">
                  {tip.icon}
                </span>
              </div>

              {/* Card Content */}
              <div className="relative mt-12">
                <h3 className="font-serif text-2xl text-[#282821] transition duration-300 group-hover:text-[#a46d42]">
                  {tip.title}
                </h3>

                <p className="mt-5 text-sm leading-8 text-[#88867d]">
                  {tip.description}
                </p>
              </div>

              {/* Bottom Decoration */}
              <div className="mt-10 flex items-center justify-between border-t border-[#e8e5dc] pt-6">
                <span className="font-serif text-sm italic text-[#a49f91]">
                  SunCart Summer Guide
                </span>

                <span className="text-lg text-[#a46d42] transition-transform duration-300 group-hover:translate-x-2">
                  →
                </span>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom Message */}
        <div
          className={`mt-14 text-center transition-all duration-1000 ease-out ${
            isVisible
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0"
          }`}
          style={{ transitionDelay: "1000ms" }}
        >
          <p className="font-serif text-xl italic text-[#77756c] sm:text-2xl">
            Take it slow. Stay sunny. Feel good.
          </p>
        </div>
      </div>
    </section>
  );
}



