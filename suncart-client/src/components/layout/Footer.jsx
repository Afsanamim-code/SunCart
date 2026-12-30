
import Link from "next/link";

const footerLinks = [
  { name: "Home", href: "/" },
  { name: "Products", href: "/products" },
  { name: "My Profile", href: "/profile" },
];

const supportLinks = [
  { name: "Contact Us", href: "mailto:hello@suncart.com" },
  { name: "Shipping Information", href: "/shipping" },
  { name: "Returns & Refunds", href: "/returns" },
  { name: "Privacy Policy", href: "/privacy" },
];

const socials = [
  {
    name: "Instagram",
    href: "https://instagram.com",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4">
        <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="17.5" cy="6.8" r="1" fill="currentColor" />
      </svg>
    ),
  },
  {
    name: "Facebook",
    href: "https://facebook.com",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
        <path d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.6-1.5h1.6V3.9c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V10H7.2v3h2.8v8h3.5Z" />
      </svg>
    ),
  },
  {
    name: "Pinterest",
    href: "https://pinterest.com",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
        <path d="M12 2a10 10 0 0 0-3.65 19.3c-.04-.78-.02-1.72.2-2.57l1.35-5.73s-.34-.68-.34-1.68c0-1.57.91-2.74 2.04-2.74.96 0 1.42.72 1.42 1.59 0 .97-.62 2.43-.94 3.78-.27 1.13.57 2.06 1.68 2.06 2.02 0 3.58-2.13 3.58-5.2 0-2.72-1.96-4.62-4.75-4.62-3.23 0-5.13 2.42-5.13 4.92 0 .97.37 2.01.84 2.58.1.12.11.23.08.35l-.31 1.25c-.05.2-.17.24-.38.15-1.42-.66-2.3-2.73-2.3-4.4 0-3.59 2.6-6.89 7.5-6.89 3.94 0 7.01 2.81 7.01 6.57 0 3.92-2.47 7.08-5.9 7.08-1.15 0-2.23-.6-2.6-1.31l-.71 2.7c-.26.98-.95 2.21-1.42 2.96A10 10 0 1 0 12 2Z" />
      </svg>
    ),
  },
];

function FooterLink({ link }) {
  const isExternal = link.href.startsWith("mailto:");

  if (isExternal) {
    return (
      <a
        href={link.href}
        className="group flex w-fit items-center gap-2 text-sm text-white/50 transition duration-300 hover:text-[#c49a70]"
      >
        <span className="h-[1px] w-0 bg-[#c49a70] transition-all duration-300 group-hover:w-3" />
        {link.name}
      </a>
    );
  }

  return (
    <Link
      href={link.href}
      className="group flex w-fit items-center gap-2 text-sm text-white/50 transition duration-300 hover:text-[#c49a70]"
    >
      <span className="h-[1px] w-0 bg-[#c49a70] transition-all duration-300 group-hover:w-3" />
      {link.name}
    </Link>
  );
}

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#282821] text-[#faf9f5]">

      {/* Top Editorial Section */}
      <div className="border-b border-white/10">
        <div className="mx-auto grid max-w-[1500px] gap-12 px-6 py-20 md:px-12 lg:grid-cols-2 lg:items-center lg:px-20">

          <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
            <p className="text-[10px] font-semibold uppercase tracking-[4px] text-[#c49a70]">
              A Season of Sunshine
            </p>

            <h2 className="mt-6 max-w-xl font-serif text-4xl leading-tight sm:text-5xl lg:text-6xl">
              Make every day
              <br />
              <span className="italic text-[#c49a70]">
                feel like summer.
              </span>
            </h2>

            <p className="mt-6 max-w-md text-sm leading-8 text-white/50">
              Discover thoughtfully selected summer essentials. Beautiful
              pieces, sunny days, and little moments that make life special.
            </p>

            <Link
              href="/products"
              className="group mt-8 inline-flex items-center gap-4 border-b border-[#c49a70]/50 pb-2 text-[10px] font-semibold uppercase tracking-[2px] text-[#c49a70] transition-all duration-300 hover:border-white hover:text-white"
            >
              Explore the collection

              <span className="transition-transform duration-300 group-hover:translate-x-2">
                →
              </span>
            </Link>
          </div>

          {/* Decorative Summer Artwork */}
          <div className="group relative flex min-h-[260px] items-center justify-center overflow-hidden bg-[#37372f] p-8">

            <div className="absolute -right-12 -top-20 h-64 w-64 rounded-full border border-[#c49a70]/20 transition-transform duration-1000 group-hover:scale-125" />

            <div className="absolute -right-5 -top-12 h-48 w-48 rounded-full border border-[#c49a70]/20 transition-transform duration-1000 group-hover:scale-125" />

            <div className="absolute -bottom-20 -left-12 h-48 w-48 rounded-full border border-[#c49a70]/10" />

            <div className="relative text-center transition-transform duration-700 group-hover:-translate-y-2">

              <span className="inline-block sun-spin text-7xl text-[#c49a70]">
                ☼
              </span>

              <p className="mt-4 font-serif text-2xl italic">
                The Summer Edit
              </p>

              <p className="mt-3 text-[9px] uppercase tracking-[4px] text-white/40">
                Curated for sunny days
              </p>
            </div>

            <span className="absolute bottom-5 right-6 text-[9px] uppercase tracking-[3px] text-white/20">
              Est. 2026
            </span>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="mx-auto grid max-w-[1500px] gap-14 px-6 py-20 sm:grid-cols-2 lg:grid-cols-4 lg:px-20">

        {/* Brand */}
        <div>
          <Link href="/" className="group inline-block">
            <h2 className="font-serif text-3xl tracking-tight">
              SunCart<span className="text-[#c49a70]">.</span>
            </h2>

            <p className="mt-1 text-[9px] uppercase tracking-[3px] text-white/40">
              The Summer Edit
            </p>
          </Link>

          <p className="mt-7 max-w-xs text-sm leading-8 text-white/45">
            Bringing sunshine to your shopping experience. Find your summer
            favorites with SunCart.
          </p>

          {/* Social Links */}
          <div className="mt-8 flex gap-3">
            {socials.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.name}
                title={social.name}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/60 transition-all duration-300 hover:-translate-y-1 hover:border-[#c49a70] hover:bg-[#c49a70] hover:text-[#282821]"
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Navigation */}
        <div>
          <h3 className="text-[10px] font-semibold uppercase tracking-[3px] text-[#c49a70]">
            Explore
          </h3>

          <div className="mt-8 flex flex-col gap-5">
            {footerLinks.map((link) => (
              <FooterLink key={link.name} link={link} />
            ))}
          </div>
        </div>

        {/* Customer Support */}
        <div>
          <h3 className="text-[10px] font-semibold uppercase tracking-[3px] text-[#c49a70]">
            Customer Care
          </h3>

          <div className="mt-8 flex flex-col gap-5">
            {supportLinks.map((link) => (
              <FooterLink key={link.name} link={link} />
            ))}
          </div>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-[10px] font-semibold uppercase tracking-[3px] text-[#c49a70]">
            Get In Touch
          </h3>

          <div className="mt-8 space-y-6 text-sm">

            <div>
              <p className="mb-2 text-[9px] uppercase tracking-[2px] text-white/30">
                Email
              </p>

              <a
                href="mailto:hello@suncart.com"
                className="text-white/60 transition hover:text-[#c49a70]"
              >
                hello@suncart.com
              </a>
            </div>

            <div>
              <p className="mb-2 text-[9px] uppercase tracking-[2px] text-white/30">
                Phone
              </p>

              <a
                href="tel:+8801234567890"
                className="text-white/60 transition hover:text-[#c49a70]"
              >
                +880 1234-567890
              </a>
            </div>

            <div>
              <p className="mb-2 text-[9px] uppercase tracking-[2px] text-white/30">
                Location
              </p>

              <p className="text-white/60">
                Dhaka, Bangladesh
              </p>
            </div>

          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1500px] flex-col items-center justify-between gap-4 px-6 py-7 text-center sm:flex-row md:px-12 lg:px-20">

          <p className="text-[10px] tracking-wide text-white/35">
            © 2026 SunCart. All rights reserved.
          </p>

          <p className="font-serif text-sm italic text-[#c49a70]">
            Made with sunshine ☼
          </p>

          <Link
            href="/"
            className="text-[9px] uppercase tracking-[2px] text-white/35 transition hover:text-[#c49a70]"
          >
            Back to top ↑
          </Link>

        </div>
      </div>

    </footer>
  );
}
