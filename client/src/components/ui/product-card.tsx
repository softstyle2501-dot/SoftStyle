import { Product, useCart } from "@/lib/cart-context";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Plus, ShoppingBag } from "lucide-react";
import { cn } from "@/lib/utils";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();

  return (
    <div className="group relative flex flex-col bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
      <div className="aspect-[3/4] relative overflow-hidden bg-secondary/20">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        {product.badged && (
          <Badge className="absolute top-3 left-3 bg-white/90 text-primary hover:bg-white shadow-sm backdrop-blur-sm">
            COD Available
          </Badge>
        )}
        
        {/* Quick add button that appears on hover */}
        <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out">
          <Button 
            className="w-full rounded-full shadow-lg bg-white text-foreground hover:bg-primary hover:text-white"
            onClick={() => addToCart(product)}
          >
            <ShoppingBag className="w-4 h-4 mr-2" />
            Add to Cart
          </Button>
        </div>
      </div>
      
      <div className="p-4 flex flex-col flex-1">
        <div className="flex justify-between items-start mb-1">
          <h3 className="font-medium text-foreground group-hover:text-primary transition-colors">
            {product.name}
          </h3>
          <span className="font-bold text-primary">₹{product.price}</span>
        </div>
        <p className="text-xs text-muted-foreground line-clamp-1 mb-3">
          {product.description}
        </p>
      </div>
    </div>
  );
}
