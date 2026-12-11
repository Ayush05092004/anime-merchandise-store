
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ProductGrid } from "@/components/ProductGrid";
import { getProductsByCategory } from "@/data/products";

const Figures = () => {
  const figureProducts = getProductsByCategory("figures");

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow pt-16">
        <div className="container px-4 mx-auto md:px-6 py-10">
          <h1 className="text-3xl font-bold mb-8">Premium Anime Figures</h1>
          <p className="text-muted-foreground mb-8 max-w-2xl">
            High-quality collectible figures from your favorite anime series. Each figure is 
            crafted with exceptional detail and premium materials.
          </p>
          <ProductGrid products={figureProducts} />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Figures;
