import { Link, useParams } from "wouter";
import { CheckCircle, Package, ArrowRight, Home } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function OrderConfirmation() {
  const params = useParams<{ orderNumber: string }>();
  const orderNumber = params.orderNumber;

  return (
    <Layout>
      <div className="max-w-2xl mx-auto px-4 py-16">
        <Card className="text-center">
          <CardContent className="py-12">
            <div className="w-20 h-20 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="h-12 w-12 text-green-600" />
            </div>
            
            <h1 className="text-3xl font-bold mb-4" data-testid="confirmation-title">
              Order Confirmed!
            </h1>
            
            <p className="text-muted-foreground mb-2">
              Thank you for your purchase.
            </p>
            
            {orderNumber && (
              <p className="text-lg mb-6" data-testid="order-number">
                Order Number: <span className="font-bold text-primary">{orderNumber}</span>
              </p>
            )}

            <div className="bg-muted/50 rounded-md p-6 mb-8">
              <div className="flex items-center justify-center gap-2 text-muted-foreground mb-4">
                <Package className="h-5 w-5" />
                <span>What happens next?</span>
              </div>
              <ul className="text-sm text-left space-y-3 max-w-sm mx-auto">
                <li className="flex items-start gap-2">
                  <span className="w-5 h-5 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs flex-shrink-0 mt-0.5">1</span>
                  <span>You will receive an order confirmation email shortly.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-5 h-5 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs flex-shrink-0 mt-0.5">2</span>
                  <span>We will prepare your order for shipping.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-5 h-5 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs flex-shrink-0 mt-0.5">3</span>
                  <span>You will receive tracking information once shipped.</span>
                </li>
              </ul>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/account">
                <Button variant="outline" className="gap-2 w-full sm:w-auto" data-testid="view-orders-button">
                  <Package className="h-4 w-4" />
                  View My Orders
                </Button>
              </Link>
              <Link href="/">
                <Button className="gap-2 w-full sm:w-auto" data-testid="continue-shopping-button">
                  <Home className="h-4 w-4" />
                  Continue Shopping
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}
