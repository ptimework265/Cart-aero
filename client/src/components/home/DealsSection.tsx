import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { ArrowRight, Flame } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProductGrid } from "@/components/products/ProductGrid";
import { Badge } from "@/components/ui/badge";

export function DealsSection() {
  const { data: products, isLoading } = useQuery<any[]>({
    queryKey: ["/api/products?deals=true&limit=5"],
  });

  return (
    <section className="py-12 bg-gradient-to-r from-primary/10 via-primary/5 to-transparent">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <Badge className="bg-destructive text-destructive-foreground gap-1 py-1 px-3">
              <Flame className="h-4 w-4" />
              HOT DEALS
            </Badge>
            <div>
              <h2 className="text-2xl md:text-3xl font-bold">Deal Zone</h2>
              <p className="text-muted-foreground">Limited time offers - Don't miss out!</p>
            </div>
          </div>
          <Link href="/offers">
            <Button variant="outline" className="gap-2" data-testid="view-all-deals">
              View All Deals
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
        <ProductGrid 
          products={products || []} 
          isLoading={isLoading}
          emptyMessage="No deals available at the moment"
        />
      </div>
    </section>
  );
}
