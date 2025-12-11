import { Link } from "wouter";
import { ShoppingCart, Heart, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { useCart } from "@/hooks/useCart";
import { useToast } from "@/hooks/use-toast";

interface ProductCardProps {
  product: {
    id: number;
    name: string;
    slug: string;
    price: string;
    discountPrice: string | null;
    images: string[] | null;
    stock: number;
    isFeatured?: boolean;
    brand?: { name: string } | null;
    category?: { name: string } | null;
  };
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();
  const { toast } = useToast();

  const price = parseFloat(product.price);
  const discountPrice = product.discountPrice ? parseFloat(product.discountPrice) : null;
  const discount = discountPrice ? Math.round(((price - discountPrice) / price) * 100) : 0;
  const displayPrice = discountPrice || price;
  const isInStock = product.stock > 0;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (!isInStock) {
      toast({
        title: "Out of Stock",
        description: "This product is currently unavailable",
        variant: "destructive",
      });
      return;
    }

    addToCart.mutate(
      { productId: product.id },
      {
        onSuccess: () => {
          toast({
            title: "Added to Cart",
            description: `${product.name} has been added to your cart`,
          });
        },
        onError: () => {
          toast({
            title: "Error",
            description: "Failed to add product to cart",
            variant: "destructive",
          });
        },
      }
    );
  };

  const productImage = product.images?.[0] || `https://placehold.co/400x400/1a1a2e/ffd700?text=${encodeURIComponent(product.name.slice(0, 10))}`;

  return (
    <Card className="group overflow-visible hover:border-primary transition-colors" data-testid={`product-card-${product.id}`}>
      <Link href={`/product/${product.slug}`}>
        <div className="relative aspect-square overflow-hidden bg-muted">
          <img
            src={productImage}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            loading="lazy"
          />
          {discount > 0 && (
            <Badge className="absolute top-2 left-2 bg-destructive text-destructive-foreground" data-testid={`badge-discount-${product.id}`}>
              -{discount}%
            </Badge>
          )}
          {!isInStock && (
            <div className="absolute inset-0 bg-background/80 flex items-center justify-center">
              <Badge variant="secondary" className="text-sm">Out of Stock</Badge>
            </div>
          )}
          <div className="absolute top-2 right-2 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
            <Button
              variant="secondary"
              size="icon"
              className="h-8 w-8"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
              }}
              data-testid={`button-wishlist-${product.id}`}
            >
              <Heart className="h-4 w-4" />
            </Button>
            <Button
              variant="secondary"
              size="icon"
              className="h-8 w-8"
              data-testid={`button-quickview-${product.id}`}
            >
              <Eye className="h-4 w-4" />
            </Button>
          </div>
        </div>
        <CardContent className="p-4">
          {product.brand && (
            <p className="text-xs text-muted-foreground mb-1" data-testid={`product-brand-${product.id}`}>
              {product.brand.name}
            </p>
          )}
          <h3 className="font-medium text-sm line-clamp-2 mb-2 group-hover:text-primary transition-colors min-h-[2.5rem]" data-testid={`product-name-${product.id}`}>
            {product.name}
          </h3>
          <div className="flex items-center gap-2 mb-3">
            <span className="text-lg font-bold text-foreground" data-testid={`product-price-${product.id}`}>
              ₹{displayPrice.toLocaleString("en-IN")}
            </span>
            {discountPrice && (
              <span className="text-sm text-muted-foreground line-through" data-testid={`product-original-price-${product.id}`}>
                ₹{price.toLocaleString("en-IN")}
              </span>
            )}
          </div>
          <Button
            className="w-full gap-2"
            size="sm"
            disabled={!isInStock || addToCart.isPending}
            onClick={handleAddToCart}
            data-testid={`button-add-to-cart-${product.id}`}
          >
            <ShoppingCart className="h-4 w-4" />
            {isInStock ? "Add to Cart" : "Out of Stock"}
          </Button>
        </CardContent>
      </Link>
    </Card>
  );
}
