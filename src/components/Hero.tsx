
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative bg-anime-dark overflow-hidden min-h-[70vh] md:min-h-[80vh] flex items-center">
      {/* Background image with overlay - reduced opacity for better text visibility */}
      <div 
        className="absolute inset-0 z-0 opacity-30" 
        style={{
          background: 'radial-gradient(circle at center, rgba(230, 57, 70, 0.1) 0%, rgba(26, 31, 44, 0.95) 80%)',
        }}
      />

      {/* Centered logo image with reduced opacity */}
      <div className="absolute inset-0 flex items-center justify-center opacity-20">
        <img 
          src="/lovable-uploads/c3b82bba-2ef4-4708-864f-460e5c66f20e.png" 
          alt="BANKAI-BOX Logo" 
          className="max-w-full max-h-full object-contain"
        />
      </div>

      <div className="container relative z-10 px-4 md:px-6 mx-auto">
        <div className="max-w-2xl animate-fade-in">
          <span className="inline-block text-anime-red font-medium mb-3 animate-fade-up animate-delay-100">Premium Anime Merchandise</span>
          <h1 className="text-4xl md:text-6xl font-bold mb-4 tracking-tight animate-fade-up animate-delay-200">
            Collect Your <span className="text-gradient-red">Anime Dreams</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-8 animate-fade-up animate-delay-300">
            Discover exclusive figures, manga collections, accessories, and apparel from your favorite anime series.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 animate-fade-up animate-delay-400">
            <Button size="lg" className="bg-anime-red hover:bg-red-600">
              <Link to="/products">Browse Collection</Link>
            </Button>
            <Button variant="outline" size="lg">
              <Link to="/products/featured">View Featured</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
