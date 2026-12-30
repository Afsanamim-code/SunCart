"use client";

import { useState } from "react";
import { toast } from "sonner";

const particles = [
  { top: "15%", left: "12%", delay: "0s", size: "5px" },
  { top: "25%", left: "85%", delay: "2s", size: "7px" },
  { top: "75%", left: "18%", delay: "1s", size: "4px" },
  { top: "80%", left: "78%", delay: "3s", size: "6px" },
  { top: "45%", left: "92%", delay: "1.5s", size: "4px" },
  { top: "12%", left: "65%", delay: "2.5s", size: "5px" },
  { top: "88%", left: "45%", delay: "0.5s", size: "4px" },
];

export default function Newsletter() {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e) => {
    e.preventDefault();

    if (!email.trim()) {
      toast.error("Please enter your email address.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast.error("Please enter a valid email address.");
      return;
    }

    toast.success("Thank you for joining SunCart!");
    setEmail("");
  };

  return (
    <section className="bg-[#faf8f4] px-5 py-20 sm:px-8 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="newsletter-card relative isolate overflow-hidden border border-[#e7d6c3] bg-[#f2e8db] px-5 py-20 text-center sm:px-12 sm:py-24 lg:py-28">

          {/* Animated Atmosphere */}
          <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">

            {/* Sunset Gradient */}
            <div className="newsletter-aurora absolute -inset-[30%]" />

            {/* Moving Sunlight */}
            <div className="newsletter-sunlight absolute -right-20 -top-40 h-[500px] w-[500px] rounded-full bg-[#e5b987]/30 blur-[100px]" />

            <div className="newsletter-sunlight-two absolute -bottom-52 -left-40 h-[500px] w-[500px] rounded-full bg-[#c88b65]/20 blur-[110px]" />

            {/* Sun Halo */}
            <div className="newsletter-halo absolute -right-32 -top-36 h-[430px] w-[430px] rounded-full border border-[#b88963]/20 sm:right-[5%] sm:top-[-45%]">
              <div className="absolute inset-8 rounded-full border border-[#b88963]/20" />
              <div className="absolute inset-16 rounded-full border border-[#b88963]/20" />
              <div className="absolute inset-24 rounded-full border border-[#b88963]/15" />
            </div>

            {/* Second Decorative Halo */}
            <div className="newsletter-halo-reverse absolute -bottom-52 -left-40 h-[380px] w-[380px] rounded-full border border-[#b88963]/20">
              <div className="absolute inset-10 rounded-full border border-[#b88963]/15" />
            </div>

            {/* Floating Particles */}
            {particles.map((particle, index) => (
              <span
                key={index}
                className="newsletter-particle absolute rounded-full bg-[#a46d42]/50"
                style={{
                  top: particle.top,
                  left: particle.left,
                  width: particle.size,
                  height: particle.size,
                  animationDelay: particle.delay,
                }}
              />
            ))}

            {/* Light Sweep */}
            <div className="newsletter-light-sweep absolute inset-y-0 -left-1/2 w-1/3 bg-gradient-to-r from-transparent via-white/30 to-transparent" />

            {/* Texture */}
            <div className="newsletter-texture absolute inset-0 opacity-[0.12]" />
          </div>

          {/* Main Content */}
          <div className="relative mx-auto max-w-2xl">

            <div className="flex items-center justify-center gap-3">
              <span className="h-px w-9 bg-[#a46d42]" />

              <p className="text-[10px] font-semibold uppercase tracking-[0.32em] text-[#a46d42]">
                A Note From SunCart
              </p>

              <span className="h-px w-9 bg-[#a46d42]" />
            </div>

            <div className="newsletter-content">
              <h2 className="mt-8 font-serif text-4xl leading-[1.15] tracking-tight text-[#29251f] sm:text-5xl lg:text-7xl">
                A Little Sunshine
                <br />
                <span className="newsletter-heading-accent italic">
                  in Your Inbox.
                </span>
              </h2>

              <p className="mx-auto mt-7 max-w-lg text-sm leading-8 text-[#81796f] sm:text-base">
                Fresh arrivals, little summer luxuries and exclusive
                offers. Let us bring a little sunshine to your inbox
                with things worth looking forward to.
              </p>

              {/* Subscription Form */}
              <form
                onSubmit={handleSubscribe}
                className="newsletter-form mx-auto mt-10 flex max-w-xl flex-col gap-2 border border-[#dfcbb7] bg-[#fffdf9]/90 p-2 shadow-[0_15px_45px_rgba(90,60,35,0.07)] backdrop-blur-xl transition-all duration-500 focus-within:border-[#a46d42] focus-within:shadow-[0_15px_50px_rgba(164,109,66,0.16)] sm:flex-row sm:rounded-full"
              >
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  aria-label="Email address"
                  className="min-w-0 flex-1 bg-transparent px-5 py-4 text-sm text-[#29251f] outline-none placeholder:text-[#a49a8d]"
                />

                <button
                  type="submit"
                  className="newsletter-button group/btn flex items-center justify-center gap-3 bg-[#a46d42] px-8 py-4 text-[10px] font-semibold uppercase tracking-[0.18em] text-white transition-all duration-500 hover:bg-[#855432] sm:rounded-full"
                >
                  Join The List

                  <span className="text-base transition-transform duration-300 group-hover/btn:translate-x-1">
                    →
                  </span>
                </button>
              </form>

              <div className="mt-7 flex items-center justify-center gap-2">
                <span className="text-xs text-[#a46d42]">✳</span>

                <p className="text-[9px] font-medium uppercase tracking-[0.2em] text-[#a49a8d]">
                  Good things only. No spam, ever.
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}