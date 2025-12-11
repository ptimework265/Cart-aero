import { Link } from "wouter";
import { 
  Cpu, 
  HardDrive, 
  Monitor, 
  MemoryStick, 
  Fan, 
  Zap, 
  Box, 
  Keyboard,
  Mouse,
  Headphones,
  Gamepad2
} from "lucide-react";

const categories = [
  {
    name: "Processors",
    slug: "processors",
    icon: Cpu,
    subcategories: [
      { name: "AMD Ryzen", slug: "amd-ryzen" },
      { name: "Intel Core", slug: "intel-core" },
      { name: "AMD Threadripper", slug: "amd-threadripper" },
    ],
  },
  {
    name: "Graphics Cards",
    slug: "graphics-cards",
    icon: Monitor,
    subcategories: [
      { name: "NVIDIA GeForce", slug: "nvidia-geforce" },
      { name: "AMD Radeon", slug: "amd-radeon" },
      { name: "Intel Arc", slug: "intel-arc" },
    ],
  },
  {
    name: "Motherboards",
    slug: "motherboards",
    icon: HardDrive,
    subcategories: [
      { name: "AMD Chipset", slug: "amd-chipset" },
      { name: "Intel Chipset", slug: "intel-chipset" },
    ],
  },
  {
    name: "RAM",
    slug: "ram",
    icon: MemoryStick,
    subcategories: [
      { name: "DDR4", slug: "ddr4" },
      { name: "DDR5", slug: "ddr5" },
      { name: "Laptop RAM", slug: "laptop-ram" },
    ],
  },
  {
    name: "Storage",
    slug: "storage",
    icon: HardDrive,
    subcategories: [
      { name: "SSD", slug: "ssd" },
      { name: "HDD", slug: "hdd" },
      { name: "NVMe", slug: "nvme" },
    ],
  },
  {
    name: "CPU Coolers",
    slug: "cpu-coolers",
    icon: Fan,
    subcategories: [
      { name: "AIO Liquid Coolers", slug: "aio-liquid" },
      { name: "Air Coolers", slug: "air-coolers" },
      { name: "Custom Cooling", slug: "custom-cooling" },
    ],
  },
  {
    name: "Power Supply",
    slug: "power-supply",
    icon: Zap,
    subcategories: [
      { name: "80+ Gold", slug: "80-plus-gold" },
      { name: "80+ Platinum", slug: "80-plus-platinum" },
      { name: "Modular PSU", slug: "modular-psu" },
    ],
  },
  {
    name: "Cabinets",
    slug: "cabinets",
    icon: Box,
    subcategories: [
      { name: "Mid Tower", slug: "mid-tower" },
      { name: "Full Tower", slug: "full-tower" },
      { name: "Mini ITX", slug: "mini-itx" },
    ],
  },
  {
    name: "Gaming Gears",
    slug: "gaming-gears",
    icon: Gamepad2,
    subcategories: [
      { name: "Gaming Keyboards", slug: "gaming-keyboards" },
      { name: "Gaming Mouse", slug: "gaming-mouse" },
      { name: "Gaming Headsets", slug: "gaming-headsets" },
      { name: "Gaming Chairs", slug: "gaming-chairs" },
    ],
  },
];

export function MegaMenu() {
  return (
    <div 
      className="absolute left-0 top-full w-[800px] bg-background border border-border shadow-lg z-50"
      data-testid="mega-menu"
    >
      <div className="grid grid-cols-3 gap-0 p-4">
        {categories.map((category) => (
          <div key={category.slug} className="p-3">
            <Link 
              href={`/category/${category.slug}`}
              className="flex items-center gap-2 font-medium text-foreground hover:text-primary transition-colors mb-2"
              data-testid={`mega-menu-category-${category.slug}`}
            >
              <category.icon className="h-4 w-4" />
              <span>{category.name}</span>
            </Link>
            <ul className="space-y-1 ml-6">
              {category.subcategories.map((sub) => (
                <li key={sub.slug}>
                  <Link
                    href={`/category/${sub.slug}`}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                    data-testid={`mega-menu-subcategory-${sub.slug}`}
                  >
                    {sub.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t bg-muted/50 p-4">
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">
            Browse all categories and find the best deals
          </span>
          <Link href="/products">
            <span className="text-sm font-medium text-primary hover:underline" data-testid="mega-menu-view-all">
              View All Products
            </span>
          </Link>
        </div>
      </div>
    </div>
  );
}
