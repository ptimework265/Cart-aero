import { Link } from "wouter";
import { 
  Facebook, 
  Twitter, 
  Instagram, 
  Youtube,
  Phone,
  Mail,
  MapPin,
  CreditCard,
  Truck,
  Shield,
  Headphones
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import logoImage from "@assets/images_1765424653587.jpeg";

export function Footer() {
  return (
    <footer className="bg-sidebar text-sidebar-foreground">
      <div className="bg-background border-t">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-primary/10 rounded-full">
                <Truck className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h4 className="font-medium text-foreground">Free Shipping</h4>
                <p className="text-sm text-muted-foreground">On orders over ₹5000</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="p-3 bg-primary/10 rounded-full">
                <Shield className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h4 className="font-medium text-foreground">Secure Payment</h4>
                <p className="text-sm text-muted-foreground">100% secure payment</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="p-3 bg-primary/10 rounded-full">
                <Headphones className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h4 className="font-medium text-foreground">24/7 Support</h4>
                <p className="text-sm text-muted-foreground">Dedicated support</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="p-3 bg-primary/10 rounded-full">
                <CreditCard className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h4 className="font-medium text-foreground">Easy Returns</h4>
                <p className="text-sm text-muted-foreground">7 days return policy</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <img
                src={logoImage}
                alt="Aerotec Systems"
                className="h-12 w-12 rounded-full object-cover"
              />
              <div>
                <h3 className="text-xl font-bold text-primary">AEROTEC</h3>
                <p className="text-xs text-sidebar-foreground/70">SYSTEMS</p>
              </div>
            </div>
            <p className="text-sidebar-foreground/80 mb-4 text-sm leading-relaxed">
              Your trusted destination for premium computer hardware, gaming gear, and custom PC components. 
              We offer the latest technology at competitive prices with exceptional customer service.
            </p>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm">
                <Phone className="h-4 w-4 text-primary" />
                <span>+91 123 456 7890</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Mail className="h-4 w-4 text-primary" />
                <span>support@aerotec.in</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <MapPin className="h-4 w-4 text-primary" />
                <span>123 Tech Street, Bangalore, India</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-primary">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/products" className="hover:text-primary transition-colors" data-testid="footer-link-products">
                  All Products
                </Link>
              </li>
              <li>
                <Link href="/offers" className="hover:text-primary transition-colors" data-testid="footer-link-offers">
                  Offers & Deals
                </Link>
              </li>
              <li>
                <Link href="/brands" className="hover:text-primary transition-colors" data-testid="footer-link-brands">
                  Shop by Brand
                </Link>
              </li>
              <li>
                <Link href="/build-pc" className="hover:text-primary transition-colors" data-testid="footer-link-build">
                  Build Your PC
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-primary">Customer Service</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/contact" className="hover:text-primary transition-colors" data-testid="footer-link-contact">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-primary transition-colors" data-testid="footer-link-faq">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="/shipping" className="hover:text-primary transition-colors" data-testid="footer-link-shipping">
                  Shipping Info
                </Link>
              </li>
              <li>
                <Link href="/returns" className="hover:text-primary transition-colors" data-testid="footer-link-returns">
                  Returns & Refunds
                </Link>
              </li>
              <li>
                <Link href="/warranty" className="hover:text-primary transition-colors" data-testid="footer-link-warranty">
                  Warranty
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-primary">Newsletter</h4>
            <p className="text-sm mb-4 text-sidebar-foreground/80">
              Subscribe to get updates on new products and exclusive offers.
            </p>
            <div className="flex gap-2">
              <Input
                type="email"
                placeholder="Your email"
                className="bg-sidebar-accent border-sidebar-border text-sidebar-foreground placeholder:text-sidebar-foreground/50"
                data-testid="input-newsletter"
              />
              <Button size="sm" data-testid="button-subscribe">
                Subscribe
              </Button>
            </div>
            <div className="flex gap-3 mt-6">
              <a href="#" className="hover:text-primary transition-colors" data-testid="social-facebook">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-primary transition-colors" data-testid="social-twitter">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-primary transition-colors" data-testid="social-instagram">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-primary transition-colors" data-testid="social-youtube">
                <Youtube className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-sidebar-border">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-sidebar-foreground/70">
            <p>&copy; 2024 Aerotec Systems. All rights reserved.</p>
            <div className="flex gap-4">
              <Link href="/privacy" className="hover:text-primary transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="hover:text-primary transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
