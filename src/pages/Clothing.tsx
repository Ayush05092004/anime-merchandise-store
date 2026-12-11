
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ProductGrid } from "@/components/ProductGrid";
import { getProductsByCategory } from "@/data/products";

const Clothing = () => {
  const clothingProducts = getProductsByCategory("clothing");

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow pt-16">
        <div className="container px-4 mx-auto md:px-6 py-10">
          <h1 className="text-3xl font-bold mb-8">Anime-Inspired Clothing</h1>
          <p className="text-muted-foreground mb-8 max-w-2xl">
            Express your passion for anime with our stylish and comfortable apparel. 
            From t-shirts to hoodies, find the perfect outfit to showcase your favorite series.
          </p>
          <ProductGrid products={clothingProducts} />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Clothing;
