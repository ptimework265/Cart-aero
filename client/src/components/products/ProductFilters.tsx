import { useState } from "react";
import { ChevronDown, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";

interface FilterOption {
  id: string;
  label: string;
  count?: number;
}

interface FiltersState {
  priceRange: [number, number];
  brands: string[];
  categories: string[];
  availability: string[];
}

interface ProductFiltersProps {
  categories?: FilterOption[];
  brands?: FilterOption[];
  maxPrice?: number;
  filters: FiltersState;
  onFiltersChange: (filters: FiltersState) => void;
  onClearFilters: () => void;
}

export function ProductFilters({
  categories = [],
  brands = [],
  maxPrice = 500000,
  filters,
  onFiltersChange,
  onClearFilters,
}: ProductFiltersProps) {
  const [openSections, setOpenSections] = useState<string[]>(["price", "brand", "availability"]);

  const toggleSection = (section: string) => {
    setOpenSections((prev) =>
      prev.includes(section) ? prev.filter((s) => s !== section) : [...prev, section]
    );
  };

  const handlePriceChange = (value: number[]) => {
    onFiltersChange({
      ...filters,
      priceRange: [value[0], value[1]],
    });
  };

  const handleBrandToggle = (brandId: string) => {
    const newBrands = filters.brands.includes(brandId)
      ? filters.brands.filter((b) => b !== brandId)
      : [...filters.brands, brandId];
    onFiltersChange({
      ...filters,
      brands: newBrands,
    });
  };

  const handleCategoryToggle = (categoryId: string) => {
    const newCategories = filters.categories.includes(categoryId)
      ? filters.categories.filter((c) => c !== categoryId)
      : [...filters.categories, categoryId];
    onFiltersChange({
      ...filters,
      categories: newCategories,
    });
  };

  const handleAvailabilityToggle = (value: string) => {
    const newAvailability = filters.availability.includes(value)
      ? filters.availability.filter((a) => a !== value)
      : [...filters.availability, value];
    onFiltersChange({
      ...filters,
      availability: newAvailability,
    });
  };

  const hasActiveFilters =
    filters.brands.length > 0 ||
    filters.categories.length > 0 ||
    filters.availability.length > 0 ||
    filters.priceRange[0] > 0 ||
    filters.priceRange[1] < maxPrice;

  return (
    <div className="space-y-4" data-testid="product-filters">
      {hasActiveFilters && (
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium">Active Filters</span>
          <Button variant="ghost" size="sm" onClick={onClearFilters} data-testid="button-clear-filters">
            <X className="h-4 w-4 mr-1" />
            Clear All
          </Button>
        </div>
      )}

      <Collapsible
        open={openSections.includes("price")}
        onOpenChange={() => toggleSection("price")}
      >
        <CollapsibleTrigger className="flex items-center justify-between w-full py-2 font-medium" data-testid="filter-section-price">
          Price Range
          <ChevronDown className={`h-4 w-4 transition-transform ${openSections.includes("price") ? "rotate-180" : ""}`} />
        </CollapsibleTrigger>
        <CollapsibleContent className="pt-2 pb-4 space-y-4">
          <Slider
            min={0}
            max={maxPrice}
            step={1000}
            value={[filters.priceRange[0], filters.priceRange[1]]}
            onValueChange={handlePriceChange}
            className="mt-2"
            data-testid="slider-price-range"
          />
          <div className="flex items-center justify-between text-sm">
            <span>₹{filters.priceRange[0].toLocaleString("en-IN")}</span>
            <span>₹{filters.priceRange[1].toLocaleString("en-IN")}</span>
          </div>
        </CollapsibleContent>
      </Collapsible>

      <Collapsible
        open={openSections.includes("availability")}
        onOpenChange={() => toggleSection("availability")}
      >
        <CollapsibleTrigger className="flex items-center justify-between w-full py-2 font-medium" data-testid="filter-section-availability">
          Availability
          <ChevronDown className={`h-4 w-4 transition-transform ${openSections.includes("availability") ? "rotate-180" : ""}`} />
        </CollapsibleTrigger>
        <CollapsibleContent className="pt-2 pb-4 space-y-2">
          <label className="flex items-center gap-2 cursor-pointer">
            <Checkbox
              checked={filters.availability.includes("in_stock")}
              onCheckedChange={() => handleAvailabilityToggle("in_stock")}
              data-testid="checkbox-in-stock"
            />
            <span className="text-sm">In Stock</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <Checkbox
              checked={filters.availability.includes("out_of_stock")}
              onCheckedChange={() => handleAvailabilityToggle("out_of_stock")}
              data-testid="checkbox-out-of-stock"
            />
            <span className="text-sm">Out of Stock</span>
          </label>
        </CollapsibleContent>
      </Collapsible>

      {brands.length > 0 && (
        <Collapsible
          open={openSections.includes("brand")}
          onOpenChange={() => toggleSection("brand")}
        >
          <CollapsibleTrigger className="flex items-center justify-between w-full py-2 font-medium" data-testid="filter-section-brand">
            Brand
            <ChevronDown className={`h-4 w-4 transition-transform ${openSections.includes("brand") ? "rotate-180" : ""}`} />
          </CollapsibleTrigger>
          <CollapsibleContent className="pt-2 pb-4 space-y-2 max-h-48 overflow-y-auto">
            {brands.map((brand) => (
              <label key={brand.id} className="flex items-center gap-2 cursor-pointer">
                <Checkbox
                  checked={filters.brands.includes(brand.id)}
                  onCheckedChange={() => handleBrandToggle(brand.id)}
                  data-testid={`checkbox-brand-${brand.id}`}
                />
                <span className="text-sm flex-1">{brand.label}</span>
                {brand.count !== undefined && (
                  <Badge variant="secondary" className="text-xs">
                    {brand.count}
                  </Badge>
                )}
              </label>
            ))}
          </CollapsibleContent>
        </Collapsible>
      )}

      {categories.length > 0 && (
        <Collapsible
          open={openSections.includes("category")}
          onOpenChange={() => toggleSection("category")}
        >
          <CollapsibleTrigger className="flex items-center justify-between w-full py-2 font-medium" data-testid="filter-section-category">
            Category
            <ChevronDown className={`h-4 w-4 transition-transform ${openSections.includes("category") ? "rotate-180" : ""}`} />
          </CollapsibleTrigger>
          <CollapsibleContent className="pt-2 pb-4 space-y-2 max-h-48 overflow-y-auto">
            {categories.map((category) => (
              <label key={category.id} className="flex items-center gap-2 cursor-pointer">
                <Checkbox
                  checked={filters.categories.includes(category.id)}
                  onCheckedChange={() => handleCategoryToggle(category.id)}
                  data-testid={`checkbox-category-${category.id}`}
                />
                <span className="text-sm flex-1">{category.label}</span>
                {category.count !== undefined && (
                  <Badge variant="secondary" className="text-xs">
                    {category.count}
                  </Badge>
                )}
              </label>
            ))}
          </CollapsibleContent>
        </Collapsible>
      )}
    </div>
  );
}
