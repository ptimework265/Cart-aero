import { Link } from "wouter";
import { Button } from "@/components/ui/button";

const promos = [
  {
    id: 1,
    title: "RTX 50 Series",
    subtitle: "Experience next-gen gaming",
    image: "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=600&h=300&fit=crop",
    link: "/category/graphics-cards",
    buttonText: "Shop Now",
  },
  {
    id: 2,
    title: "AMD Ryzen 9000",
    subtitle: "Ultimate performance",
    image: "https://images.unsplash.com/photo-1555617981-dac3880eac6e?w=600&h=300&fit=crop",
    link: "/category/processors",
    buttonText: "Explore",
  },
  {
    id: 3,
    title: "Gaming Peripherals",
    subtitle: "Complete your setup",
    image: "https://images.unsplash.com/photo-1593640408182-31c70c8268f5?w=600&h=300&fit=crop",
    link: "/category/gaming-gears",
    buttonText: "View All",
  },
];

export function PromoBanners() {
  return (
    <section className="py-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4" data-testid="promo-banners">
          {promos.map((promo) => (
            <div
              key={promo.id}
              className="relative overflow-hidden rounded-md h-[200px] group"
            >
              <img
                src={promo.image}
                alt={promo.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <h3 className="text-xl font-bold text-white mb-1">{promo.title}</h3>
                <p className="text-white/80 text-sm mb-3">{promo.subtitle}</p>
                <Link href={promo.link}>
                  <Button size="sm" data-testid={`promo-button-${promo.id}`}>
                    {promo.buttonText}
                  </Button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
