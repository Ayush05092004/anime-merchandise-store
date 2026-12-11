
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ProductGrid } from "@/components/ProductGrid";
import { getProductsByCategory } from "@/data/products";

const Accessories = () => {
  const accessoriesProducts = getProductsByCategory("accessories");

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow pt-16">
        <div className="container px-4 mx-auto md:px-6 py-10">
          <h1 className="text-3xl font-bold mb-8">Anime Accessories</h1>
          <p className="text-muted-foreground mb-8 max-w-2xl">
            Complete your collection with our range of anime accessories including keychains, 
            phone cases, pins, posters, and more from your favorite series.
          </p>
          <ProductGrid products={accessoriesProducts} />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Accessories;
