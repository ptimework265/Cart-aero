import { Link } from "wouter";
import { ArrowRight, ShoppingBag, Zap, Shield, Truck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Layout } from "@/components/layout/Layout";
import logoImage from "@assets/images_1765424653587.jpeg";

export default function Landing() {
  return (
    <Layout>
      <section className="relative overflow-hidden bg-gradient-to-br from-sidebar via-sidebar to-background">
        <div className="max-w-7xl mx-auto px-4 py-20 md:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6" data-testid="landing-title">
                Build Your
                <span className="text-primary block">Dream PC</span>
              </h1>
              <p className="text-lg text-white/80 mb-8 max-w-lg mx-auto lg:mx-0">
                Premium computer hardware, gaming gear, and custom PC components. 
                Shop from India's most trusted tech store with unbeatable prices and exceptional service.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link href="/products">
                  <Button size="lg" className="gap-2 w-full sm:w-auto" data-testid="shop-now-button">
                    <ShoppingBag className="h-5 w-5" />
                    Shop Now
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
                <a href="/api/login">
                  <Button size="lg" variant="outline" className="w-full sm:w-auto bg-transparent border-white text-white hover:bg-white/10" data-testid="login-button">
                    Login / Register
                  </Button>
                </a>
              </div>
            </div>
            <div className="hidden lg:flex justify-center">
              <img
                src={logoImage}
                alt="Aerotec Systems"
                className="w-80 h-80 rounded-full object-cover shadow-2xl"
              />
            </div>
          </div>
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent pointer-events-none" style={{ top: "60%" }} />
      </section>

      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Zap className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-2">Latest Technology</h3>
                <p className="text-muted-foreground">
                  Stay ahead with the newest processors, graphics cards, and components from top brands.
                </p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-2">Genuine Products</h3>
                <p className="text-muted-foreground">
                  100% authentic products with manufacturer warranty and dedicated support.
                </p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Truck className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-2">Fast Delivery</h3>
                <p className="text-muted-foreground">
                  Free shipping on orders over ₹5000 with quick and secure delivery across India.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-16 bg-muted/50">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Build Your Perfect Setup?</h2>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join thousands of satisfied customers who trust Aerotec Systems for their tech needs.
          </p>
          <Link href="/products">
            <Button size="lg" className="gap-2" data-testid="explore-products-button">
              Explore Products
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>
    </Layout>
  );
}
