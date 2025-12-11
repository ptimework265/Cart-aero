import { Link } from "wouter";
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight, ShoppingCart } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { useCart } from "@/hooks/useCart";
import { useToast } from "@/hooks/use-toast";

export default function Cart() {
  const { items, isLoading, subtotal, itemCount, updateQuantity, removeFromCart, clearCart } = useCart();
  const { toast } = useToast();

  if (isLoading) {
    return (
      <Layout>
        <div className="max-w-7xl mx-auto px-4 py-8">
          <Skeleton className="h-10 w-48 mb-8" />
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-4">
              {[1, 2, 3].map((i) => (
                <Skeleton key={i} className="h-32" />
              ))}
            </div>
            <Skeleton className="h-64" />
          </div>
        </div>
      </Layout>
    );
  }

  if (items.length === 0) {
    return (
      <Layout>
        <div className="max-w-7xl mx-auto px-4 py-16">
          <div className="text-center max-w-md mx-auto">
            <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mx-auto mb-6">
              <ShoppingCart className="h-12 w-12 text-muted-foreground" />
            </div>
            <h1 className="text-2xl font-bold mb-4" data-testid="empty-cart-title">Your Cart is Empty</h1>
            <p className="text-muted-foreground mb-8">
              Looks like you haven't added anything to your cart yet.
              Start shopping to fill it up!
            </p>
            <Link href="/products">
              <Button className="gap-2" data-testid="continue-shopping-button">
                <ShoppingBag className="h-4 w-4" />
                Continue Shopping
              </Button>
            </Link>
          </div>
        </div>
      </Layout>
    );
  }

  const handleUpdateQuantity = (itemId: number, newQuantity: number) => {
    if (newQuantity < 1) return;
    updateQuantity.mutate({ itemId, quantity: newQuantity });
  };

  const handleRemoveItem = (itemId: number, productName: string) => {
    removeFromCart.mutate(itemId, {
      onSuccess: () => {
        toast({
          title: "Item Removed",
          description: `${productName} has been removed from your cart`,
        });
      },
    });
  };

  const handleClearCart = () => {
    clearCart.mutate(undefined, {
      onSuccess: () => {
        toast({
          title: "Cart Cleared",
          description: "All items have been removed from your cart",
        });
      },
    });
  };

  const shipping = subtotal >= 5000 ? 0 : 99;
  const total = subtotal + shipping;

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-2xl md:text-3xl font-bold" data-testid="cart-title">
            Shopping Cart ({itemCount} {itemCount === 1 ? "item" : "items"})
          </h1>
          <Button variant="outline" onClick={handleClearCart} disabled={clearCart.isPending} data-testid="clear-cart-button">
            Clear Cart
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => {
              const price = item.product.discountPrice 
                ? parseFloat(item.product.discountPrice) 
                : parseFloat(item.product.price);
              const itemTotal = price * item.quantity;
              const image = item.product.images?.[0] || `https://placehold.co/100x100/1a1a2e/ffd700?text=Product`;

              return (
                <Card key={item.id} data-testid={`cart-item-${item.id}`}>
                  <CardContent className="p-4">
                    <div className="flex gap-4">
                      <Link href={`/product/${item.product.slug}`}>
                        <img
                          src={image}
                          alt={item.product.name}
                          className="w-24 h-24 object-cover rounded-md"
                        />
                      </Link>
                      <div className="flex-1">
                        <Link href={`/product/${item.product.slug}`}>
                          <h3 className="font-medium hover:text-primary transition-colors" data-testid={`cart-item-name-${item.id}`}>
                            {item.product.name}
                          </h3>
                        </Link>
                        <p className="text-lg font-bold mt-1" data-testid={`cart-item-price-${item.id}`}>
                          ₹{price.toLocaleString("en-IN")}
                        </p>
                        {item.product.stock < 5 && item.product.stock > 0 && (
                          <p className="text-sm text-orange-500 mt-1">
                            Only {item.product.stock} left in stock
                          </p>
                        )}
                      </div>
                      <div className="flex flex-col items-end gap-4">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleRemoveItem(item.id, item.product.name)}
                          disabled={removeFromCart.isPending}
                          data-testid={`cart-remove-${item.id}`}
                        >
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                        <div className="flex items-center border rounded-md">
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8"
                            onClick={() => handleUpdateQuantity(item.id, item.quantity - 1)}
                            disabled={item.quantity <= 1 || updateQuantity.isPending}
                            data-testid={`cart-decrease-${item.id}`}
                          >
                            <Minus className="h-3 w-3" />
                          </Button>
                          <span className="w-10 text-center text-sm" data-testid={`cart-quantity-${item.id}`}>
                            {item.quantity}
                          </span>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8"
                            onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)}
                            disabled={item.quantity >= item.product.stock || updateQuantity.isPending}
                            data-testid={`cart-increase-${item.id}`}
                          >
                            <Plus className="h-3 w-3" />
                          </Button>
                        </div>
                        <p className="font-bold" data-testid={`cart-item-total-${item.id}`}>
                          ₹{itemTotal.toLocaleString("en-IN")}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <div>
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span data-testid="cart-subtotal">₹{subtotal.toLocaleString("en-IN")}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Shipping</span>
                  <span data-testid="cart-shipping">
                    {shipping === 0 ? (
                      <span className="text-green-600">FREE</span>
                    ) : (
                      `₹${shipping}`
                    )}
                  </span>
                </div>
                {shipping > 0 && (
                  <p className="text-sm text-muted-foreground">
                    Add ₹{(5000 - subtotal).toLocaleString("en-IN")} more for free shipping
                  </p>
                )}
                <Separator />
                <div className="flex justify-between text-lg font-bold">
                  <span>Total</span>
                  <span data-testid="cart-total">₹{total.toLocaleString("en-IN")}</span>
                </div>
              </CardContent>
              <CardFooter className="flex-col gap-4">
                <Link href="/checkout" className="w-full">
                  <Button className="w-full gap-2" size="lg" data-testid="checkout-button">
                    Proceed to Checkout
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
                <Link href="/products" className="w-full">
                  <Button variant="outline" className="w-full" data-testid="continue-shopping">
                    Continue Shopping
                  </Button>
                </Link>
              </CardFooter>
            </Card>
          </div>
        </div>
      </div>
    </Layout>
  );
}
