import { Link } from "wouter";

const brands = [
  { name: "AMD", slug: "amd", logo: "https://placehold.co/150x80/1a1a2e/ffd700?text=AMD" },
  { name: "Intel", slug: "intel", logo: "https://placehold.co/150x80/1a1a2e/ffd700?text=Intel" },
  { name: "NVIDIA", slug: "nvidia", logo: "https://placehold.co/150x80/1a1a2e/ffd700?text=NVIDIA" },
  { name: "ASUS", slug: "asus", logo: "https://placehold.co/150x80/1a1a2e/ffd700?text=ASUS" },
  { name: "MSI", slug: "msi", logo: "https://placehold.co/150x80/1a1a2e/ffd700?text=MSI" },
  { name: "Gigabyte", slug: "gigabyte", logo: "https://placehold.co/150x80/1a1a2e/ffd700?text=Gigabyte" },
  { name: "Corsair", slug: "corsair", logo: "https://placehold.co/150x80/1a1a2e/ffd700?text=Corsair" },
  { name: "G.Skill", slug: "gskill", logo: "https://placehold.co/150x80/1a1a2e/ffd700?text=G.Skill" },
  { name: "NZXT", slug: "nzxt", logo: "https://placehold.co/150x80/1a1a2e/ffd700?text=NZXT" },
  { name: "Cooler Master", slug: "cooler-master", logo: "https://placehold.co/150x80/1a1a2e/ffd700?text=CM" },
];

export function BrandsSection() {
  return (
    <section className="py-12 border-t">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-2">Top Brands</h2>
          <p className="text-muted-foreground">We partner with the best brands in the industry</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4" data-testid="brands-grid">
          {brands.map((brand) => (
            <Link
              key={brand.slug}
              href={`/brand/${brand.slug}`}
              className="flex items-center justify-center p-6 bg-card border rounded-md hover:border-primary transition-colors"
              data-testid={`brand-link-${brand.slug}`}
            >
              <img
                src={brand.logo}
                alt={brand.name}
                className="max-h-12 object-contain opacity-70 hover:opacity-100 transition-opacity"
              />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
