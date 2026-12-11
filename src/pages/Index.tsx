
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Categories } from "@/components/Categories";
import { ProductGrid } from "@/components/ProductGrid";
import { getFeaturedProducts } from "@/data/products";

const Index = () => {
  const featuredProducts = getFeaturedProducts();

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow pt-16">
        <Hero />
        <div className="container px-4 mx-auto md:px-6 py-16">
          <ProductGrid products={featuredProducts} title="Featured Products" />
        </div>
        <Categories />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
