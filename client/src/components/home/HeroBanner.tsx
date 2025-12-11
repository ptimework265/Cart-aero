import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

const banners = [
  {
    id: 1,
    title: "Build Your Dream PC",
    subtitle: "Premium components at unbeatable prices",
    image: "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=1600&h=500&fit=crop",
    buttonText: "Shop Now",
    link: "/products",
    gradient: "from-black/70 via-black/50 to-transparent",
  },
  {
    id: 2,
    title: "RTX 50 Series Available",
    subtitle: "Next-gen gaming performance is here",
    image: "https://images.unsplash.com/photo-1591488320449-011701bb6704?w=1600&h=500&fit=crop",
    buttonText: "View Graphics Cards",
    link: "/category/graphics-cards",
    gradient: "from-black/70 via-black/50 to-transparent",
  },
  {
    id: 3,
    title: "Winter Sale",
    subtitle: "Up to 50% off on selected items",
    image: "https://images.unsplash.com/photo-1593640408182-31c70c8268f5?w=1600&h=500&fit=crop",
    buttonText: "View Offers",
    link: "/offers",
    gradient: "from-black/70 via-black/50 to-transparent",
  },
];

export function HeroBanner() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % banners.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const goToPrevious = () => {
    setCurrentSlide((prev) => (prev - 1 + banners.length) % banners.length);
  };

  const goToNext = () => {
    setCurrentSlide((prev) => (prev + 1) % banners.length);
  };

  return (
    <div className="relative overflow-hidden" data-testid="hero-banner">
      <div
        className="flex transition-transform duration-500 ease-in-out"
        style={{ transform: `translateX(-${currentSlide * 100}%)` }}
      >
        {banners.map((banner) => (
          <div
            key={banner.id}
            className="w-full flex-shrink-0 relative h-[300px] md:h-[400px] lg:h-[500px]"
          >
            <img
              src={banner.image}
              alt={banner.title}
              className="w-full h-full object-cover"
            />
            <div className={`absolute inset-0 bg-gradient-to-r ${banner.gradient}`} />
            <div className="absolute inset-0 flex items-center">
              <div className="max-w-7xl mx-auto px-4 w-full">
                <div className="max-w-xl">
                  <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
                    {banner.title}
                  </h2>
                  <p className="text-lg md:text-xl text-white/90 mb-6">
                    {banner.subtitle}
                  </p>
                  <Link href={banner.link}>
                    <Button size="lg" data-testid={`hero-button-${banner.id}`}>
                      {banner.buttonText}
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <Button
        variant="ghost"
        size="icon"
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white"
        onClick={goToPrevious}
        data-testid="hero-prev-button"
      >
        <ChevronLeft className="h-6 w-6" />
      </Button>

      <Button
        variant="ghost"
        size="icon"
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white"
        onClick={goToNext}
        data-testid="hero-next-button"
      >
        <ChevronRight className="h-6 w-6" />
      </Button>

      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
        {banners.map((_, index) => (
          <button
            key={index}
            className={`w-3 h-3 rounded-full transition-colors ${
              index === currentSlide ? "bg-primary" : "bg-white/50"
            }`}
            onClick={() => setCurrentSlide(index)}
            data-testid={`hero-dot-${index}`}
          />
        ))}
      </div>
    </div>
  );
}
