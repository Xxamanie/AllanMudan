import { Star, ShoppingCart, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useCart } from "@/hooks/use-cart";
import { formatPrice, Currency } from "@/lib/currency";

interface Product {
  id: string;
  title: string;
  description: string;
  price: string;
  category: string;
  format: string;
  imageUrl?: string;
  featured: boolean;
}

interface ProductCardProps {
  product: Product;
  currency: Currency;
}

export default function ProductCard({ product, currency }: ProductCardProps) {
  const { addToCart } = useCart();

  const getBadgeText = () => {
    if (product.featured) return "Bestseller";
    if (product.category === "audio") return "Audio Series";
    if (product.format === "bundle") return "Digital + Audio";
    return "New Release";
  };

  const getBadgeVariant = () => {
    if (product.featured) return "default";
    if (product.category === "audio") return "secondary";
    return "outline";
  };

  return (
    <div className="bg-card rounded-xl shadow-lg overflow-hidden product-card transition-transform hover:shadow-xl">
      <img 
        src={product.imageUrl || "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"} 
        alt={product.title}
        className="w-full h-48 object-cover"
      />
      <div className="p-6">
        <div className="flex items-center justify-between mb-3">
          <Badge variant={getBadgeVariant()} className="text-sm font-medium">
            {getBadgeText()}
          </Badge>
          <span className="text-accent font-bold text-lg" data-testid={`price-${product.id}`}>
            {formatPrice(product.price, currency)}
          </span>
        </div>
        <h3 className="text-xl font-semibold mb-2 text-card-foreground" data-testid={`title-${product.id}`}>
          {product.title}
        </h3>
        <p className="text-muted-foreground mb-4 line-clamp-2" data-testid={`description-${product.id}`}>
          {product.description}
        </p>
        <div className="flex items-center mb-4">
          <div className="flex text-accent mr-2">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-current" />
            ))}
          </div>
          <span className="text-sm text-muted-foreground">
            ({Math.floor(Math.random() * 100) + 10} reviews)
          </span>
        </div>
        <div className="flex space-x-2">
          <Button 
            className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
            onClick={() => addToCart(product.id)}
            data-testid={`add-to-cart-${product.id}`}
          >
            <ShoppingCart className="mr-2 w-4 h-4" />
            Add to Cart
          </Button>
          <Button 
            variant="outline"
            size="icon"
            className="border-border hover:bg-muted"
            data-testid={`quick-view-${product.id}`}
          >
            <Eye className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
