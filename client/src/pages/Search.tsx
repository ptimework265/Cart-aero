import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { Search as SearchIcon } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { ProductGrid } from "@/components/products/ProductGrid";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function Search() {
  const [location, navigate] = useLocation();
  const searchParams = new URLSearchParams(location.split("?")[1] || "");
  const initialQuery = searchParams.get("q") || "";
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [activeQuery, setActiveQuery] = useState(initialQuery);

  const { data: products, isLoading } = useQuery<any[]>({
    queryKey: [`/api/products?search=${encodeURIComponent(activeQuery)}`],
    enabled: activeQuery.length > 0,
  });

  useEffect(() => {
    const params = new URLSearchParams(location.split("?")[1] || "");
    const q = params.get("q") || "";
    if (q !== activeQuery) {
      setSearchQuery(q);
      setActiveQuery(q);
    }
  }, [location]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setActiveQuery(searchQuery.trim());
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto mb-12">
          <h1 className="text-3xl font-bold text-center mb-6" data-testid="search-title">Search Products</h1>
          <form onSubmit={handleSearch} className="flex gap-2">
            <Input
              type="search"
              placeholder="Search for products, brands, categories..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1"
              data-testid="search-input"
            />
            <Button type="submit" className="gap-2" data-testid="search-submit">
              <SearchIcon className="h-4 w-4" />
              Search
            </Button>
          </form>
        </div>

        {activeQuery && (
          <>
            <h2 className="text-xl font-semibold mb-6" data-testid="search-results-title">
              {isLoading 
                ? "Searching..." 
                : `${products?.length || 0} results for "${activeQuery}"`
              }
            </h2>
            <ProductGrid
              products={products || []}
              isLoading={isLoading}
              emptyMessage={`No products found for "${activeQuery}"`}
            />
          </>
        )}

        {!activeQuery && (
          <div className="text-center py-16">
            <SearchIcon className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground">
              Enter a search term to find products
            </p>
          </div>
        )}
      </div>
    </Layout>
  );
}
