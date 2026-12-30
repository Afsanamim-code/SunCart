import Hero from "@/components/home/Hero";
import CategorySection from "@/components/home/CategorySection";
import PopularProducts from "@/components/home/PopularProducts";
import SummerCare from "@/components/home/SummerCare";
import TopBrands from "@/components/home/TopBrands";
import Newsletter from "@/components/home/Newsletter";

export default function HomePage() {
  return (
    <>
      <Hero />

      <CategorySection />

      <PopularProducts />

      <SummerCare />

      <TopBrands />

      <Newsletter />
    </>
  );
}