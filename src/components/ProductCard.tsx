
import { Link } from "react-router-dom";
import { ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Product } from "@/data/products";
import { useCart } from "@/contexts/CartContext";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { id, name, price, imageUrl, rating, stock, isNew, featured } = product;
  const { addToCart } = useCart();

  return (
    <div className="bg-card rounded-lg overflow-hidden border border-border group transition-all duration-300 hover:border-anime-red hover:-translate-y-1">
      <Link to={`/products/${id}`} className="block relative overflow-hidden">
        <div className="aspect-[3/4] overflow-hidden bg-anime-darkgray">
          <img 
            src={imageUrl} 
            alt={name} 
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
          />
        </div>
        <div className="absolute top-2 left-2 flex flex-col gap-2">
          {isNew && (
            <Badge className="bg-anime-red text-white">New</Badge>
          )}
          {featured && (
            <Badge variant="outline" className="bg-background/80 backdrop-blur-sm border-anime-red text-white">
              Featured
            </Badge>
          )}
        </div>
      </Link>
      <div className="p-4">
        <div className="flex items-start justify-between gap-2">
          <Link to={`/products/${id}`} className="block">
            <h3 className="font-medium text-foreground line-clamp-2 hover:text-anime-red transition-colors">{name}</h3>
          </Link>
          <span className="font-semibold text-anime-red whitespace-nowrap">${price.toFixed(2)}</span>
        </div>
        <div className="flex items-center justify-between mt-3">
          <div className="flex items-center gap-1 text-sm">
            <span className="text-yellow-400">★</span>
            <span className="text-muted-foreground">{rating} • {stock} in stock</span>
          </div>
          <Button size="sm" className="bg-anime-red hover:bg-red-600" onClick={() => addToCart(product)}>
            <ShoppingCart className="h-4 w-4 mr-1" />
            <span className="sr-only md:not-sr-only md:inline">Add</span>
          </Button>
        </div>
      </div>
    </div>
  );
}
