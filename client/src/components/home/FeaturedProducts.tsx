import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProductGrid } from "@/components/products/ProductGrid";

export function FeaturedProducts() {
  const { data: products, isLoading } = useQuery<any[]>({
    queryKey: ["/api/products?featured=true&limit=10"],
  });

  return (
    <section className="py-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold mb-2">Featured Products</h2>
            <p className="text-muted-foreground">Hand-picked top products just for you</p>
          </div>
          <Link href="/products?featured=true">
            <Button variant="outline" className="gap-2" data-testid="view-all-featured">
              View All
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
        <ProductGrid 
          products={products || []} 
          isLoading={isLoading}
          emptyMessage="No featured products available"
        />
      </div>
    </section>
  );
}
