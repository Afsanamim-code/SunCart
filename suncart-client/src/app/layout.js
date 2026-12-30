import "./globals.css";
import "animate.css";
export const instant = false;

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Toaster } from "sonner";

export const metadata = {
  title: "SunCart | Summer Essentials Store",
  description:
    "Discover your summer essentials. Shop premium fashion, skincare, sunglasses and accessories at SunCart.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />

        <main className="min-h-screen">
          {children}
        </main>

        <Footer />

        <Toaster position="top-right" richColors />
      </body>
    </html>
  );
}