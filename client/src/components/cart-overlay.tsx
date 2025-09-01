import { X, Plus, Minus, Trash2, CreditCard } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/hooks/use-cart";
// import { formatPrice, Currency } from "@/lib/currency";
type Currency = 'GBP' | 'USD' | 'NGN';
const formatPrice = (price: string, currency: Currency) => `${currency} ${price}`;
import { useLocation } from "wouter";

interface CartOverlayProps {
  currency: Currency;
}

export default function CartOverlay({ currency }: CartOverlayProps) {
  const { items, isOpen, setIsOpen, updateQuantity, removeFromCart, total } = useCart();
  const [, setLocation] = useLocation();

  if (!isOpen) return null;

  const handleCheckout = () => {
    setIsOpen(false);
    setLocation("/checkout");
  };

  const handleContinueShopping = () => {
    setIsOpen(false);
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50" onClick={() => setIsOpen(false)}>
      <div 
        className="fixed right-0 top-0 h-full w-full max-w-md bg-card shadow-xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 border-b border-border">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-semibold" data-testid="cart-title">Shopping Cart</h3>
            <Button 
              variant="ghost"
              size="icon"
              onClick={() => setIsOpen(false)}
              data-testid="close-cart-button"
            >
              <X />
            </Button>
          </div>
        </div>
        
        <div className="flex-1 overflow-y-auto p-6 cart-scroll">
          {items.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-muted-foreground">Your cart is empty</p>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item: any) => (
                <div key={item.id} className="flex items-center space-x-4 py-4 border-b border-border">
                  <img 
                    src={item.product.imageUrl || "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?ixlib=rb-4.0.3&auto=format&fit=crop&w=80&h=80"} 
                    alt={item.product.title}
                    className="w-16 h-16 object-cover rounded"
                  />
                  <div className="flex-1">
                    <h4 className="font-medium" data-testid={`cart-item-title-${item.id}`}>
                      {item.product.title}
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      {item.product.format}
                    </p>
                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center space-x-2">
                        <Button
                          variant="outline"
                          size="icon"
                          className="w-8 h-8"
                          onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))}
                          data-testid={`decrease-quantity-${item.id}`}
                        >
                          <Minus className="w-3 h-3" />
                        </Button>
                        <span className="font-medium" data-testid={`quantity-${item.id}`}>
                          {item.quantity}
                        </span>
                        <Button
                          variant="outline"
                          size="icon"
                          className="w-8 h-8"
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          data-testid={`increase-quantity-${item.id}`}
                        >
                          <Plus className="w-3 h-3" />
                        </Button>
                      </div>
                      <span className="font-bold text-accent" data-testid={`item-total-${item.id}`}>
                        {formatPrice((parseFloat(item.product.price) * item.quantity).toString(), currency)}
                      </span>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-destructive hover:bg-destructive/10"
                    onClick={() => removeFromCart(item.id)}
                    data-testid={`remove-item-${item.id}`}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              ))}
            </div>
          )}
        </div>
        
        {items.length > 0 && (
          <div className="p-6 border-t border-border">
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-lg font-semibold">Total:</span>
                <span className="text-2xl font-bold text-accent" data-testid="cart-total">
                  {formatPrice(total, currency)}
                </span>
              </div>
              <Button 
                className="w-full bg-accent hover:bg-accent/90 text-accent-foreground py-3 font-semibold"
                onClick={handleCheckout}
                data-testid="checkout-button"
              >
                <CreditCard className="mr-2 w-4 h-4" />
                Proceed to Checkout
              </Button>
              <Button 
                variant="outline"
                className="w-full py-3 font-semibold"
                onClick={handleContinueShopping}
                data-testid="continue-shopping-button"
              >
                Continue Shopping
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
