import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Search, ShoppingCart, User, Menu, X, Heart, ChevronDown, Phone, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { ThemeToggle } from "@/components/ThemeToggle";
import { useAuth } from "@/hooks/useAuth";
import { useCart } from "@/hooks/useCart";
import { MegaMenu } from "./MegaMenu";
import logoImage from "@assets/images_1765424653587.jpeg";

export function Header() {
  const [location] = useLocation();
  const { user, isAuthenticated } = useAuth();
  const { itemCount } = useCart();
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showMegaMenu, setShowMegaMenu] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/search?q=${encodeURIComponent(searchQuery)}`;
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-background border-b">
      <div className="bg-sidebar text-sidebar-foreground">
        <div className="max-w-7xl mx-auto px-4 py-2 flex items-center justify-between gap-4 text-sm">
          <div className="flex items-center gap-4 flex-wrap">
            <a href="tel:+911234567890" className="flex items-center gap-1 hover:text-primary transition-colors" data-testid="link-phone">
              <Phone className="h-3 w-3" />
              <span>+91 123 456 7890</span>
            </a>
            <a href="mailto:support@aerotec.in" className="flex items-center gap-1 hover:text-primary transition-colors" data-testid="link-email">
              <Mail className="h-3 w-3" />
              <span>support@aerotec.in</span>
            </a>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/offers" className="hover:text-primary transition-colors" data-testid="link-offers">
              Offers
            </Link>
            <Link href="/contact" className="hover:text-primary transition-colors" data-testid="link-contact">
              Contact Us
            </Link>
          </div>
        </div>
      </div>

      <div className="bg-background">
        <div className="max-w-7xl mx-auto px-4 py-3">
          <div className="flex items-center justify-between gap-4">
            <Link href="/" className="flex-shrink-0" data-testid="link-logo">
              <img
                src={logoImage}
                alt="Aerotec Systems"
                className="h-12 w-12 rounded-full object-cover"
              />
            </Link>

            <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-2xl">
              <div className="flex w-full">
                <Input
                  type="search"
                  placeholder="Search for products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="rounded-r-none border-r-0 focus-visible:ring-0 focus-visible:ring-offset-0"
                  data-testid="input-search"
                />
                <Button type="submit" className="rounded-l-none" data-testid="button-search">
                  <Search className="h-4 w-4" />
                </Button>
              </div>
            </form>

            <div className="flex items-center gap-2">
              <ThemeToggle />
              
              <Link href="/wishlist" className="hidden sm:block">
                <Button variant="ghost" size="icon" data-testid="button-wishlist">
                  <Heart className="h-5 w-5" />
                </Button>
              </Link>

              <Link href="/cart">
                <Button variant="ghost" size="icon" className="relative" data-testid="button-cart">
                  <ShoppingCart className="h-5 w-5" />
                  {itemCount > 0 && (
                    <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs" data-testid="badge-cart-count">
                      {itemCount > 99 ? "99+" : itemCount}
                    </Badge>
                  )}
                </Button>
              </Link>

              {isAuthenticated ? (
                <Link href="/account">
                  <Button variant="ghost" size="icon" data-testid="button-account">
                    <User className="h-5 w-5" />
                  </Button>
                </Link>
              ) : (
                <a href="/api/login">
                  <Button variant="outline" size="sm" data-testid="button-login">
                    Login
                  </Button>
                </a>
              )}

              <Button
                variant="ghost"
                size="icon"
                className="md:hidden"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                data-testid="button-mobile-menu"
              >
                {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </Button>
            </div>
          </div>

          <form onSubmit={handleSearch} className="md:hidden mt-3">
            <div className="flex w-full">
              <Input
                type="search"
                placeholder="Search for products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="rounded-r-none border-r-0 focus-visible:ring-0 focus-visible:ring-offset-0"
                data-testid="input-search-mobile"
              />
              <Button type="submit" className="rounded-l-none" data-testid="button-search-mobile">
                <Search className="h-4 w-4" />
              </Button>
            </div>
          </form>
        </div>
      </div>

      <nav className="hidden md:block bg-sidebar text-sidebar-foreground border-t border-sidebar-border">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center gap-1">
            <div
              className="relative"
              onMouseEnter={() => setShowMegaMenu(true)}
              onMouseLeave={() => setShowMegaMenu(false)}
            >
              <Button
                variant="ghost"
                className="text-sidebar-foreground hover:text-primary hover:bg-sidebar-accent gap-1 rounded-none h-12"
                data-testid="button-categories"
              >
                <Menu className="h-4 w-4" />
                <span>Categories</span>
                <ChevronDown className="h-4 w-4" />
              </Button>
              {showMegaMenu && <MegaMenu />}
            </div>
            
            <Link href="/products">
              <Button
                variant="ghost"
                className={`text-sidebar-foreground hover:text-primary hover:bg-sidebar-accent rounded-none h-12 ${
                  location === "/products" ? "text-primary" : ""
                }`}
                data-testid="link-all-products"
              >
                All Products
              </Button>
            </Link>

            <Link href="/category/gaming-gears">
              <Button
                variant="ghost"
                className="text-sidebar-foreground hover:text-primary hover:bg-sidebar-accent rounded-none h-12"
                data-testid="link-gaming-gears"
              >
                Gaming Gears
              </Button>
            </Link>

            <Link href="/category/processors">
              <Button
                variant="ghost"
                className="text-sidebar-foreground hover:text-primary hover:bg-sidebar-accent rounded-none h-12"
                data-testid="link-processors"
              >
                Processors
              </Button>
            </Link>

            <Link href="/category/graphics-cards">
              <Button
                variant="ghost"
                className="text-sidebar-foreground hover:text-primary hover:bg-sidebar-accent rounded-none h-12"
                data-testid="link-graphics"
              >
                Graphics Cards
              </Button>
            </Link>

            <Link href="/offers">
              <Button
                variant="ghost"
                className="text-sidebar-foreground hover:text-primary hover:bg-sidebar-accent rounded-none h-12"
                data-testid="link-offers-nav"
              >
                Offers
              </Button>
            </Link>

            <Link href="/brands">
              <Button
                variant="ghost"
                className="text-sidebar-foreground hover:text-primary hover:bg-sidebar-accent rounded-none h-12"
                data-testid="link-brands"
              >
                Brands
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {mobileMenuOpen && (
        <div className="md:hidden bg-background border-t">
          <div className="px-4 py-2 space-y-1">
            <Link href="/products" onClick={() => setMobileMenuOpen(false)}>
              <Button variant="ghost" className="w-full justify-start" data-testid="mobile-link-products">
                All Products
              </Button>
            </Link>
            <Link href="/category/gaming-gears" onClick={() => setMobileMenuOpen(false)}>
              <Button variant="ghost" className="w-full justify-start" data-testid="mobile-link-gaming">
                Gaming Gears
              </Button>
            </Link>
            <Link href="/category/processors" onClick={() => setMobileMenuOpen(false)}>
              <Button variant="ghost" className="w-full justify-start" data-testid="mobile-link-processors">
                Processors
              </Button>
            </Link>
            <Link href="/category/graphics-cards" onClick={() => setMobileMenuOpen(false)}>
              <Button variant="ghost" className="w-full justify-start" data-testid="mobile-link-graphics">
                Graphics Cards
              </Button>
            </Link>
            <Link href="/offers" onClick={() => setMobileMenuOpen(false)}>
              <Button variant="ghost" className="w-full justify-start" data-testid="mobile-link-offers">
                Offers
              </Button>
            </Link>
            <Link href="/brands" onClick={() => setMobileMenuOpen(false)}>
              <Button variant="ghost" className="w-full justify-start" data-testid="mobile-link-brands">
                Brands
              </Button>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
