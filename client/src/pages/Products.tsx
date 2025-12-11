import { useState, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { useLocation, useParams } from "wouter";
import { Layout } from "@/components/layout/Layout";
import { ProductGrid } from "@/components/products/ProductGrid";
import { ProductFilters } from "@/components/products/ProductFilters";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { SlidersHorizontal, Grid3X3, List } from "lucide-react";

interface FiltersState {
  priceRange: [number, number];
  brands: string[];
  categories: string[];
  availability: string[];
}

export default function Products() {
  const [location] = useLocation();
  const params = useParams<{ slug?: string }>();
  
  const searchParams = new URLSearchParams(location.split("?")[1] || "");
  const searchQuery = searchParams.get("q");
  const featured = searchParams.get("featured");
  
  const categorySlug = params.slug || searchParams.get("category");

  const [sortBy, setSortBy] = useState("newest");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [filters, setFilters] = useState<FiltersState>({
    priceRange: [0, 500000],
    brands: [],
    categories: [],
    availability: [],
  });

  const queryUrl = useMemo(() => {
    const params = new URLSearchParams();
    if (categorySlug) params.append("category", categorySlug);
    if (searchQuery) params.append("search", searchQuery);
    if (featured === "true") params.append("featured", "true");
    return `/api/products${params.toString() ? `?${params.toString()}` : ""}`;
  }, [categorySlug, searchQuery, featured]);

  const { data: products, isLoading } = useQuery<any[]>({
    queryKey: [queryUrl],
  });

  const { data: brands } = useQuery<any[]>({
    queryKey: ["/api/brands"],
  });

  const { data: categories } = useQuery<any[]>({
    queryKey: ["/api/categories"],
  });

  const handleClearFilters = () => {
    setFilters({
      priceRange: [0, 500000],
      brands: [],
      categories: [],
      availability: [],
    });
  };

  const brandOptions = brands?.map((b) => ({ id: String(b.id), label: b.name })) || [];
  const categoryOptions = categories?.map((c) => ({ id: String(c.id), label: c.name })) || [];

  const pageTitle = searchQuery 
    ? `Search results for "${searchQuery}"` 
    : categorySlug 
      ? `${categorySlug.split("-").map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" ")}`
      : featured === "true"
        ? "Featured Products"
        : "All Products";

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold" data-testid="products-title">
              {pageTitle}
            </h1>
            <p className="text-muted-foreground mt-1">
              {products?.length || 0} products found
            </p>
          </div>
        </div>

        <div className="flex gap-8">
          <aside className="hidden lg:block w-64 flex-shrink-0">
            <div className="sticky top-24 bg-card border rounded-md p-4">
              <h3 className="font-semibold mb-4">Filters</h3>
              <ProductFilters
                brands={brandOptions}
                categories={categoryOptions}
                filters={filters}
                onFiltersChange={setFilters}
                onClearFilters={handleClearFilters}
              />
            </div>
          </aside>

          <div className="flex-1">
            <div className="flex items-center justify-between mb-6 gap-4 flex-wrap">
              <div className="flex items-center gap-2">
                <Sheet>
                  <SheetTrigger asChild>
                    <Button variant="outline" className="lg:hidden gap-2" data-testid="mobile-filters-button">
                      <SlidersHorizontal className="h-4 w-4" />
                      Filters
                    </Button>
                  </SheetTrigger>
                  <SheetContent side="left" className="w-80">
                    <SheetHeader>
                      <SheetTitle>Filters</SheetTitle>
                    </SheetHeader>
                    <div className="mt-6">
                      <ProductFilters
                        brands={brandOptions}
                        categories={categoryOptions}
                        filters={filters}
                        onFiltersChange={setFilters}
                        onClearFilters={handleClearFilters}
                      />
                    </div>
                  </SheetContent>
                </Sheet>

                <div className="hidden sm:flex border rounded-md">
                  <Button
                    variant={viewMode === "grid" ? "secondary" : "ghost"}
                    size="icon"
                    onClick={() => setViewMode("grid")}
                    data-testid="view-grid"
                  >
                    <Grid3X3 className="h-4 w-4" />
                  </Button>
                  <Button
                    variant={viewMode === "list" ? "secondary" : "ghost"}
                    size="icon"
                    onClick={() => setViewMode("list")}
                    data-testid="view-list"
                  >
                    <List className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-sm text-muted-foreground">Sort by:</span>
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-40" data-testid="sort-select">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="newest">Newest</SelectItem>
                    <SelectItem value="price_low">Price: Low to High</SelectItem>
                    <SelectItem value="price_high">Price: High to Low</SelectItem>
                    <SelectItem value="popular">Popularity</SelectItem>
                    <SelectItem value="discount">Discount</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <ProductGrid
              products={products || []}
              isLoading={isLoading}
              emptyMessage="No products match your criteria"
            />
          </div>
        </div>
      </div>
    </Layout>
  );
}
