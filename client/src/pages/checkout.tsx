import { useState, useEffect } from "react";
import { useStripe, useElements, PaymentElement, Elements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import { useLocation } from "wouter";
import { ArrowLeft, Lock, CreditCard } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useCart } from "@/hooks/use-cart";
import { useAuth } from "@/hooks/use-auth";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { formatPrice, Currency } from "@/lib/currency";

// Initialize Stripe
const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY || "");

const CheckoutForm = ({ currency }: { currency: Currency }) => {
  const stripe = useStripe();
  const elements = useElements();
  const { items, total, clearCart } = useCart();
  const { user } = useAuth();
  const { toast } = useToast();
  const [, setLocation] = useLocation();
  const [loading, setLoading] = useState(false);
  const [customerInfo, setCustomerInfo] = useState({
    firstName: user?.firstName || "",
    lastName: user?.lastName || "",
    email: user?.email || "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!stripe || !elements) {
      return;
    }

    setLoading(true);

    try {
      const { error, paymentIntent } = await stripe.confirmPayment({
        elements,
        confirmParams: {
          return_url: `${window.location.origin}/order-confirmation`,
        },
        redirect: "if_required",
      });

      if (error) {
        toast({
          title: "Payment Failed",
          description: error.message,
          variant: "destructive",
        });
      } else if (paymentIntent?.status === "succeeded") {
        // Confirm payment with backend
        await apiRequest("POST", "/api/confirm-payment", {
          paymentIntentId: paymentIntent.id,
          orderData: {
            total: total.toString(),
            currency: currency.toLowerCase(),
            customerInfo,
            items: items.map((item: any) => ({
              productId: item.productId,
              quantity: item.quantity,
              price: item.product.price,
            })),
          },
        });

        toast({
          title: "Payment Successful",
          description: "Thank you for your purchase! You will receive an email confirmation shortly.",
        });

        // Clear cart and redirect
        await clearCart();
        setLocation("/");
      }
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Something went wrong. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCustomerInfo(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Customer Information */}
      <Card>
        <CardHeader>
          <CardTitle>Customer Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="firstName">First Name</Label>
              <Input
                id="firstName"
                name="firstName"
                value={customerInfo.firstName}
                onChange={handleInputChange}
                placeholder="John"
                required
                data-testid="input-first-name"
              />
            </div>
            <div>
              <Label htmlFor="lastName">Last Name</Label>
              <Input
                id="lastName"
                name="lastName"
                value={customerInfo.lastName}
                onChange={handleInputChange}
                placeholder="Doe"
                required
                data-testid="input-last-name"
              />
            </div>
          </div>
          <div>
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              name="email"
              type="email"
              value={customerInfo.email}
              onChange={handleInputChange}
              placeholder="john@example.com"
              required
              data-testid="input-email"
            />
          </div>
        </CardContent>
      </Card>

      {/* Payment Method */}
      <Card>
        <CardHeader>
          <CardTitle>Payment Method</CardTitle>
        </CardHeader>
        <CardContent>
          <PaymentElement />
        </CardContent>
      </Card>

      <Button 
        type="submit" 
        className="w-full bg-accent hover:bg-accent/90 text-accent-foreground py-4 text-lg font-bold"
        disabled={!stripe || loading}
        data-testid="complete-purchase-button"
      >
        <Lock className="mr-2 w-5 h-5" />
        {loading ? "Processing..." : `Complete Purchase - ${formatPrice(total, currency)}`}
      </Button>

      <div className="flex items-center justify-center text-sm text-muted-foreground">
        <Lock className="mr-2 w-4 h-4" />
        Secure 256-bit SSL encryption
      </div>
    </form>
  );
};

export default function Checkout() {
  const [, setLocation] = useLocation();
  const { items, total } = useCart();
  const { user } = useAuth();
  const [clientSecret, setClientSecret] = useState("");
  const [currency] = useState<Currency>("GBP");

  useEffect(() => {
    if (!user) {
      setLocation("/");
      return;
    }

    if (items.length === 0) {
      setLocation("/");
      return;
    }

    // Create PaymentIntent
    apiRequest("POST", "/api/create-payment-intent", { 
      amount: total,
      currency: currency.toLowerCase(),
    })
      .then((res) => res.json())
      .then((data) => {
        setClientSecret(data.clientSecret);
      })
      .catch((error) => {
        console.error("Error creating payment intent:", error);
      });
  }, [user, items, total, currency, setLocation]);

  if (!user) {
    return null;
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Your cart is empty</h2>
          <Button onClick={() => setLocation("/")} data-testid="return-home-button">
            Return to Shopping
          </Button>
        </div>
      </div>
    );
  }

  if (!clientSecret) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          <div className="mb-8">
            <Button 
              variant="ghost" 
              onClick={() => setLocation("/")}
              className="mb-4"
              data-testid="back-to-shopping-button"
            >
              <ArrowLeft className="mr-2 w-4 h-4" />
              Back to Shopping
            </Button>
            <h1 className="text-3xl font-bold text-primary text-center">Secure Checkout</h1>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Checkout Form */}
            <div>
              <Elements stripe={stripePromise} options={{ clientSecret }}>
                <CheckoutForm currency={currency} />
              </Elements>
            </div>

            {/* Order Summary */}
            <Card className="h-fit">
              <CardHeader>
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {items.map((item: any) => (
                  <div key={item.id} className="flex justify-between items-center py-2 border-b border-border">
                    <div className="flex-1">
                      <p className="font-medium" data-testid={`order-item-title-${item.id}`}>
                        {item.product.title}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {item.product.format} × {item.quantity}
                      </p>
                    </div>
                    <span className="font-bold" data-testid={`order-item-price-${item.id}`}>
                      {formatPrice(parseFloat(item.product.price) * item.quantity, currency)}
                    </span>
                  </div>
                ))}
                
                <div className="pt-4 space-y-2">
                  <div className="flex justify-between">
                    <span>Subtotal:</span>
                    <span data-testid="order-subtotal">{formatPrice(total, currency)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Tax:</span>
                    <span data-testid="order-tax">{formatPrice(0, currency)}</span>
                  </div>
                  <div className="flex justify-between text-xl font-bold text-accent border-t border-border pt-2">
                    <span>Total:</span>
                    <span data-testid="order-total">{formatPrice(total, currency)}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
