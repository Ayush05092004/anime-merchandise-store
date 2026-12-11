
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

interface Category {
  name: string;
  description: string;
  image: string;
  link: string;
}

const categories: Category[] = [
  {
    name: 'Manga',
    description: 'Discover the latest and greatest manga series',
    image: 'https://images.unsplash.com/photo-1531501410720-c8d437636169',
    link: '/products/manga'
  },
  {
    name: 'Figures',
    description: 'Premium quality anime figures and collectibles',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTfIMNbScGx0O3B8iSACjuUCiffXsPWhuv6TQ&s',
    link: '/products/figures'
  },
  {
    name: 'Accessories',
    description: 'Accessories for the ultimate anime fan',
    image: 'https://images.unsplash.com/photo-1546938576-6e6a64f317cc',
    link: '/products/accessories'
  },
  {
    name: 'Clothing',
    description: 'Stylish anime-inspired apparel and fashion',
    image: 'https://thalasiknitfab.com/cdn/shop/files/AKIRAANIMETSHIRTFORMEN_2_1200x1200.webp?v=1713165867',
    link: '/products/clothing'
  }
];

export function Categories() {
  return (
    <section className="py-16 bg-background">
      <div className="container px-4 md:px-6 mx-auto">
        <div className="flex flex-col items-center text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Popular Categories</h2>
          <p className="text-muted-foreground max-w-2xl">Explore our most sought-after collections and find your next favorite item</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category, index) => (
            <Link 
              key={category.name} 
              to={category.link}
              className={cn(
                "group relative overflow-hidden rounded-lg border border-border bg-card hover:border-anime-red transition-all duration-300",
                "animate-fade-up",
                {
                  "animate-delay-100": index === 0,
                  "animate-delay-200": index === 1,
                  "animate-delay-300": index === 2,
                  "animate-delay-400": index === 3,
                }
              )}
            >
              <div className="aspect-square overflow-hidden">
                <img 
                  src={category.image} 
                  alt={category.name} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent p-6 flex flex-col justify-end">
                  <h3 className="text-xl font-bold text-white mb-1">{category.name}</h3>
                  <p className="text-gray-200 text-sm">{category.description}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
