import { Star, ShoppingCart, Truck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Product } from '@/data/products';
import { useCart } from '@/context/CartContext';
import { toast } from 'sonner';

interface ProductCardProps {
  product: Product;
  index?: number;
}

const ProductCard = ({ product, index = 0 }: ProductCardProps) => {
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart(product);
    toast.success(`${product.name} added to cart!`, {
      description: `$${product.price.toLocaleString()}`,
    });
  };

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <Card 
      className="group overflow-hidden hover-lift border-border/50 bg-card animate-fade-in"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <CardContent className="p-0">
        {/* Image container */}
        <div className="relative overflow-hidden bg-muted/30">
          {product.badge && (
            <Badge className="absolute top-3 left-3 z-10 bg-brand-orange text-white border-0">
              {product.badge}
            </Badge>
          )}
          {discount > 0 && (
            <Badge className="absolute top-3 right-3 z-10 bg-destructive text-destructive-foreground border-0">
              -{discount}%
            </Badge>
          )}
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-105"
          />
          {!product.inStock && (
            <div className="absolute inset-0 bg-background/80 flex items-center justify-center">
              <span className="text-muted-foreground font-medium">Out of Stock</span>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-4 space-y-3">
          {/* Brand */}
          <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
            {product.brand}
          </p>

          {/* Name */}
          <h3 className="font-semibold text-foreground line-clamp-2 min-h-[2.5rem] group-hover:text-primary transition-colors">
            {product.name}
          </h3>

          {/* Rating */}
          <div className="flex items-center gap-1.5">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`h-3.5 w-3.5 ${
                    i < Math.floor(product.rating)
                      ? 'fill-brand-orange text-brand-orange'
                      : 'text-muted-foreground/30'
                  }`}
                />
              ))}
            </div>
            <span className="text-xs text-muted-foreground">
              {product.rating} ({product.reviews.toLocaleString()})
            </span>
          </div>

          {/* Specs preview */}
          <div className="text-xs text-muted-foreground space-y-1">
            <p>{product.specs.processor}</p>
            <p>{product.specs.ram} RAM • {product.specs.storage}</p>
          </div>

          {/* Price */}
          <div className="flex items-baseline gap-2">
            <span className="text-xl font-bold text-foreground">
              ${product.price.toLocaleString()}
            </span>
            {product.originalPrice && (
              <span className="text-sm text-muted-foreground line-through">
                ${product.originalPrice.toLocaleString()}
              </span>
            )}
          </div>

          {/* Shipping badge */}
          {product.freeShipping && (
            <div className="flex items-center gap-1.5 text-xs text-brand-mint-dark">
              <Truck className="h-3.5 w-3.5" />
              <span>Free Shipping</span>
            </div>
          )}

          {/* Add to cart */}
          <Button
            onClick={handleAddToCart}
            disabled={!product.inStock}
            className="w-full mt-2 bg-primary hover:bg-primary/90 text-primary-foreground transition-all duration-200"
          >
            <ShoppingCart className="h-4 w-4 mr-2" />
            Add to Cart
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default ProductCard;
