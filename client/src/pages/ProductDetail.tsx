import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useParams, Link } from "wouter";
import { 
  ShoppingCart, 
  Heart, 
  Share2, 
  ChevronRight, 
  Minus, 
  Plus,
  Check,
  X,
  Truck,
  Shield,
  RotateCcw
} from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Skeleton } from "@/components/ui/skeleton";
import { ProductGrid } from "@/components/products/ProductGrid";
import { useCart } from "@/hooks/useCart";
import { useToast } from "@/hooks/use-toast";

interface Product {
  id: number;
  name: string;
  slug: string;
  description: string | null;
  shortDescription: string | null;
  price: string;
  discountPrice: string | null;
  stock: number;
  sku: string | null;
  images: string[] | null;
  isFeatured: boolean;
  brand?: { id: number; name: string; slug: string } | null;
  category?: { id: number; name: string; slug: string } | null;
  specifications?: { id: number; key: string; value: string }[];
}

export default function ProductDetail() {
  const params = useParams<{ slug: string }>();
  const { addToCart } = useCart();
  const { toast } = useToast();
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);

  const { data: product, isLoading } = useQuery<Product>({
    queryKey: [`/api/products/${params.slug}`],
  });

  const { data: relatedProducts } = useQuery<any[]>({
    queryKey: [`/api/products?category=${product?.category?.slug || ""}&limit=5`],
    enabled: !!product?.category?.slug,
  });

  if (isLoading) {
    return (
      <Layout>
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Skeleton className="aspect-square" />
            <div className="space-y-4">
              <Skeleton className="h-8 w-3/4" />
              <Skeleton className="h-6 w-1/2" />
              <Skeleton className="h-10 w-1/3" />
              <Skeleton className="h-24 w-full" />
              <Skeleton className="h-12 w-full" />
            </div>
          </div>
        </div>
      </Layout>
    );
  }

  if (!product) {
    return (
      <Layout>
        <div className="max-w-7xl mx-auto px-4 py-16 text-center">
          <h1 className="text-2xl font-bold mb-4">Product Not Found</h1>
          <p className="text-muted-foreground mb-8">The product you're looking for doesn't exist.</p>
          <Link href="/products">
            <Button>Browse Products</Button>
          </Link>
        </div>
      </Layout>
    );
  }

  const price = parseFloat(product.price);
  const discountPrice = product.discountPrice ? parseFloat(product.discountPrice) : null;
  const discount = discountPrice ? Math.round(((price - discountPrice) / price) * 100) : 0;
  const displayPrice = discountPrice || price;
  const isInStock = product.stock > 0;

  const images = product.images?.length 
    ? product.images 
    : [`https://placehold.co/600x600/1a1a2e/ffd700?text=${encodeURIComponent(product.name.slice(0, 15))}`];

  const handleAddToCart = () => {
    if (!isInStock) return;

    addToCart.mutate(
      { productId: product.id, quantity },
      {
        onSuccess: () => {
          toast({
            title: "Added to Cart",
            description: `${quantity}x ${product.name} added to your cart`,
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

  // Filter out current product from related products
  const filteredRelated = relatedProducts?.filter(p => p.id !== product.id).slice(0, 4) || [];

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 py-8">
        <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-6 flex-wrap">
          <Link href="/" className="hover:text-foreground">Home</Link>
          <ChevronRight className="h-4 w-4" />
          <Link href="/products" className="hover:text-foreground">Products</Link>
          {product.category && (
            <>
              <ChevronRight className="h-4 w-4" />
              <Link href={`/category/${product.category.slug}`} className="hover:text-foreground">
                {product.category.name}
              </Link>
            </>
          )}
          <ChevronRight className="h-4 w-4" />
          <span className="text-foreground line-clamp-1">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <div className="space-y-4">
            <div className="relative aspect-square bg-muted rounded-md overflow-hidden">
              <img
                src={images[selectedImage]}
                alt={product.name}
                className="w-full h-full object-cover"
                data-testid="product-main-image"
              />
              {discount > 0 && (
                <Badge className="absolute top-4 left-4 bg-destructive text-destructive-foreground text-sm py-1 px-3">
                  -{discount}% OFF
                </Badge>
              )}
            </div>
            {images.length > 1 && (
              <div className="flex gap-2 overflow-x-auto pb-2">
                {images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`flex-shrink-0 w-20 h-20 rounded-md overflow-hidden border-2 transition-colors ${
                      selectedImage === index ? "border-primary" : "border-transparent"
                    }`}
                    data-testid={`product-thumbnail-${index}`}
                  >
                    <img src={image} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div>
            {product.brand && (
              <Link href={`/brand/${product.brand.slug}`}>
                <Badge variant="outline" className="mb-2" data-testid="product-brand">
                  {product.brand.name}
                </Badge>
              </Link>
            )}
            
            <h1 className="text-2xl md:text-3xl font-bold mb-4" data-testid="product-title">
              {product.name}
            </h1>

            {product.sku && (
              <p className="text-sm text-muted-foreground mb-4" data-testid="product-sku">
                SKU: {product.sku}
              </p>
            )}

            <div className="flex items-center gap-3 mb-6 flex-wrap">
              <span className="text-3xl font-bold" data-testid="product-display-price">
                ₹{displayPrice.toLocaleString("en-IN")}
              </span>
              {discountPrice && (
                <span className="text-xl text-muted-foreground line-through" data-testid="product-original-price">
                  ₹{price.toLocaleString("en-IN")}
                </span>
              )}
              {discount > 0 && (
                <Badge className="bg-green-500 text-white">
                  Save ₹{(price - displayPrice).toLocaleString("en-IN")}
                </Badge>
              )}
            </div>

            <div className="flex items-center gap-2 mb-6">
              {isInStock ? (
                <Badge variant="outline" className="text-green-600 border-green-600 gap-1">
                  <Check className="h-3 w-3" />
                  In Stock ({product.stock} available)
                </Badge>
              ) : (
                <Badge variant="outline" className="text-red-600 border-red-600 gap-1">
                  <X className="h-3 w-3" />
                  Out of Stock
                </Badge>
              )}
            </div>

            {product.shortDescription && (
              <p className="text-muted-foreground mb-6" data-testid="product-short-description">
                {product.shortDescription}
              </p>
            )}

            <Separator className="my-6" />

            <div className="flex items-center gap-4 mb-6">
              <span className="font-medium">Quantity:</span>
              <div className="flex items-center border rounded-md">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  disabled={quantity <= 1}
                  data-testid="quantity-decrease"
                >
                  <Minus className="h-4 w-4" />
                </Button>
                <span className="w-12 text-center" data-testid="quantity-value">{quantity}</span>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
                  disabled={quantity >= product.stock}
                  data-testid="quantity-increase"
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
            </div>

            <div className="flex gap-4 mb-8">
              <Button
                size="lg"
                className="flex-1 gap-2"
                disabled={!isInStock || addToCart.isPending}
                onClick={handleAddToCart}
                data-testid="add-to-cart-button"
              >
                <ShoppingCart className="h-5 w-5" />
                {isInStock ? "Add to Cart" : "Out of Stock"}
              </Button>
              <Button variant="outline" size="lg" data-testid="wishlist-button">
                <Heart className="h-5 w-5" />
              </Button>
              <Button variant="outline" size="lg" data-testid="share-button">
                <Share2 className="h-5 w-5" />
              </Button>
            </div>

            <div className="grid grid-cols-3 gap-4 p-4 bg-muted rounded-md">
              <div className="flex flex-col items-center text-center gap-1">
                <Truck className="h-5 w-5 text-primary" />
                <span className="text-xs font-medium">Free Shipping</span>
                <span className="text-xs text-muted-foreground">Over ₹5000</span>
              </div>
              <div className="flex flex-col items-center text-center gap-1">
                <Shield className="h-5 w-5 text-primary" />
                <span className="text-xs font-medium">Warranty</span>
                <span className="text-xs text-muted-foreground">1 Year</span>
              </div>
              <div className="flex flex-col items-center text-center gap-1">
                <RotateCcw className="h-5 w-5 text-primary" />
                <span className="text-xs font-medium">Easy Returns</span>
                <span className="text-xs text-muted-foreground">7 Days</span>
              </div>
            </div>
          </div>
        </div>

        <Tabs defaultValue="description" className="mb-12">
          <TabsList>
            <TabsTrigger value="description" data-testid="tab-description">Description</TabsTrigger>
            <TabsTrigger value="specifications" data-testid="tab-specifications">Specifications</TabsTrigger>
          </TabsList>
          <TabsContent value="description" className="mt-6">
            <div className="prose max-w-none dark:prose-invert" data-testid="product-description">
              {product.description || "No description available."}
            </div>
          </TabsContent>
          <TabsContent value="specifications" className="mt-6">
            {product.specifications && product.specifications.length > 0 ? (
              <div className="border rounded-md overflow-hidden" data-testid="specifications-table">
                <table className="w-full">
                  <tbody>
                    {product.specifications.map((spec, index) => (
                      <tr key={spec.id} className={index % 2 === 0 ? "bg-muted/50" : ""}>
                        <td className="px-4 py-3 font-medium w-1/3">{spec.key}</td>
                        <td className="px-4 py-3">{spec.value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="text-muted-foreground">No specifications available.</p>
            )}
          </TabsContent>
        </Tabs>

        {filteredRelated.length > 0 && (
          <section>
            <h2 className="text-2xl font-bold mb-6">Related Products</h2>
            <ProductGrid products={filteredRelated} />
          </section>
        )}
      </div>
    </Layout>
  );
}
