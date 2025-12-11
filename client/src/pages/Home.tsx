import { Layout } from "@/components/layout/Layout";
import { HeroBanner } from "@/components/home/HeroBanner";
import { CategorySection } from "@/components/home/CategorySection";
import { FeaturedProducts } from "@/components/home/FeaturedProducts";
import { DealsSection } from "@/components/home/DealsSection";
import { PromoBanners } from "@/components/home/PromoBanners";
import { BrandsSection } from "@/components/home/BrandsSection";

export default function Home() {
  return (
    <Layout>
      <HeroBanner />
      <PromoBanners />
      <CategorySection />
      <FeaturedProducts />
      <DealsSection />
      <BrandsSection />
    </Layout>
  );
}
