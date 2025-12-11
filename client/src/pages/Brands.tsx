import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { Layout } from "@/components/layout/Layout";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

interface Brand {
  id: number;
  name: string;
  slug: string;
  logo: string | null;
  description: string | null;
}

export default function Brands() {
  const { data: brands, isLoading } = useQuery<Brand[]>({
    queryKey: ["/api/brands"],
  });

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold mb-4" data-testid="brands-title">Shop by Brand</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            We partner with the world's leading technology brands to bring you 
            the best products at competitive prices.
          </p>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {Array.from({ length: 10 }).map((_, i) => (
              <Skeleton key={i} className="h-32" />
            ))}
          </div>
        ) : brands && brands.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4" data-testid="brands-grid">
            {brands.map((brand) => (
              <Link key={brand.id} href={`/brand/${brand.slug}`}>
                <Card className="hover:border-primary transition-colors cursor-pointer" data-testid={`brand-card-${brand.id}`}>
                  <CardContent className="p-6 flex flex-col items-center justify-center min-h-[120px]">
                    {brand.logo ? (
                      <img
                        src={brand.logo}
                        alt={brand.name}
                        className="max-h-12 object-contain mb-2"
                      />
                    ) : (
                      <div className="text-2xl font-bold text-primary mb-2">
                        {brand.name.charAt(0)}
                      </div>
                    )}
                    <span className="text-sm font-medium text-center">{brand.name}</span>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <p className="text-muted-foreground">No brands available yet.</p>
          </div>
        )}
      </div>
    </Layout>
  );
}
