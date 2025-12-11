import { Link } from "wouter";
import { 
  Cpu, 
  Monitor, 
  HardDrive, 
  MemoryStick, 
  Fan, 
  Box, 
  Zap, 
  Gamepad2 
} from "lucide-react";

const categories = [
  { name: "Processors", slug: "processors", icon: Cpu, color: "bg-blue-500" },
  { name: "Graphics Cards", slug: "graphics-cards", icon: Monitor, color: "bg-green-500" },
  { name: "Motherboards", slug: "motherboards", icon: HardDrive, color: "bg-purple-500" },
  { name: "RAM", slug: "ram", icon: MemoryStick, color: "bg-orange-500" },
  { name: "Storage", slug: "storage", icon: HardDrive, color: "bg-red-500" },
  { name: "CPU Coolers", slug: "cpu-coolers", icon: Fan, color: "bg-cyan-500" },
  { name: "Power Supply", slug: "power-supply", icon: Zap, color: "bg-yellow-500" },
  { name: "Cabinets", slug: "cabinets", icon: Box, color: "bg-pink-500" },
  { name: "Gaming Gears", slug: "gaming-gears", icon: Gamepad2, color: "bg-indigo-500" },
];

export function CategorySection() {
  return (
    <section className="py-12 bg-muted/50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-2">Shop by Category</h2>
          <p className="text-muted-foreground">Browse our wide range of computer hardware</p>
        </div>
        <div className="grid grid-cols-3 md:grid-cols-5 lg:grid-cols-9 gap-4" data-testid="category-grid">
          {categories.map((category) => (
            <Link
              key={category.slug}
              href={`/category/${category.slug}`}
              className="group flex flex-col items-center gap-3 p-4 bg-background rounded-md border hover:border-primary transition-colors"
              data-testid={`category-link-${category.slug}`}
            >
              <div className={`p-3 rounded-full ${category.color} bg-opacity-10 group-hover:bg-opacity-20 transition-colors`}>
                <category.icon className={`h-6 w-6 text-foreground`} />
              </div>
              <span className="text-sm text-center font-medium">{category.name}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
