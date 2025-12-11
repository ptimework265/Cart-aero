import { useQuery } from "@tanstack/react-query";
import { Flame, Clock, Tag } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { ProductGrid } from "@/components/products/ProductGrid";
import { Badge } from "@/components/ui/badge";

export default function Offers() {
  const { data: products, isLoading } = useQuery<any[]>({
    queryKey: ["/api/products?deals=true"],
  });

  return (
    <Layout>
      <div className="bg-gradient-to-r from-destructive/10 via-destructive/5 to-transparent">
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="flex items-center gap-4 mb-4">
            <Badge className="bg-destructive text-destructive-foreground gap-1 py-2 px-4">
              <Flame className="h-4 w-4" />
              HOT DEALS
            </Badge>
            <Badge variant="outline" className="gap-1 py-2 px-4">
              <Clock className="h-4 w-4" />
              Limited Time Only
            </Badge>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold mb-2" data-testid="offers-title">
            Special Offers & Deals
          </h1>
          <p className="text-muted-foreground max-w-2xl">
            Grab the best discounts on premium computer hardware. 
            These deals won't last forever - shop now and save big!
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex items-center gap-2 mb-6">
          <Tag className="h-5 w-5 text-primary" />
          <h2 className="text-xl font-semibold">
            {products?.length || 0} products on sale
          </h2>
        </div>
        <ProductGrid
          products={products || []}
          isLoading={isLoading}
          emptyMessage="No deals available at the moment. Check back soon!"
        />
      </div>
    </Layout>
  );
}
