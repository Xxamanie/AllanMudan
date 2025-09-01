import { useState } from "react";
import { Link } from "wouter";
import { Cross, ShoppingCart, User, ChevronDown, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useCart } from "@/hooks/use-cart.tsx";
import { useAuth } from "@/lib/auth.tsx";
// import { Currency } from "@/lib/currency";
type Currency = 'GBP' | 'USD' | 'NGN';

interface HeaderProps {
  currency: Currency;
  setCurrency: (currency: Currency) => void;
  onAuthModalOpen: () => void;
}

export default function Header({ currency, setCurrency, onAuthModalOpen }: HeaderProps) {
  const { user, logout } = useAuth();
  const { setIsOpen: setCartOpen, itemCount } = useCart();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="bg-primary text-primary-foreground shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <nav className="flex items-center justify-between py-4">
          <Link href="/">
            <div className="flex items-center space-x-4 cursor-pointer">
              <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center">
                <Cross className="text-2xl text-accent-foreground" />
              </div>
              <div>
                <h1 className="text-xl font-bold">Allan Mudan Ministries</h1>
                <p className="text-sm opacity-90">Spiritual Resources & Literature</p>
              </div>
            </div>
          </Link>
          
          <div className="hidden md:flex items-center space-x-8">
            <button 
              onClick={() => scrollToSection('home')} 
              className="hover:text-accent transition-colors"
              data-testid="nav-home"
            >
              Home
            </button>
            <button 
              onClick={() => scrollToSection('products')} 
              className="hover:text-accent transition-colors"
              data-testid="nav-products"
            >
              Books
            </button>
            <button 
              onClick={() => scrollToSection('audio')} 
              className="hover:text-accent transition-colors"
              data-testid="nav-audio"
            >
              Audio
            </button>
            <button 
              onClick={() => scrollToSection('about')} 
              className="hover:text-accent transition-colors"
              data-testid="nav-about"
            >
              About
            </button>
            <button 
              onClick={() => scrollToSection('contact')} 
              className="hover:text-accent transition-colors"
              data-testid="nav-contact"
            >
              Contact
            </button>
          </div>

          <div className="flex items-center space-x-4">
            <Select value={currency} onValueChange={(value: Currency) => setCurrency(value)}>
              <SelectTrigger className="w-20 bg-primary-foreground text-primary" data-testid="currency-selector">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="GBP">£ GBP</SelectItem>
                <SelectItem value="USD">$ USD</SelectItem>
                <SelectItem value="NGN">₦ NGN</SelectItem>
              </SelectContent>
            </Select>
            
            <Button
              variant="ghost"
              size="sm"
              className="relative p-2 hover:bg-primary/80"
              onClick={() => setCartOpen(true)}
              data-testid="cart-button"
            >
              <ShoppingCart className="text-xl" />
              {itemCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-accent text-accent-foreground text-xs w-6 h-6 rounded-full flex items-center justify-center cart-badge">
                  {itemCount}
                </span>
              )}
            </Button>
            
            <div className="relative">
              <Button
                variant="ghost"
                size="sm"
                className="flex items-center space-x-2 hover:bg-primary/80 px-3 py-2"
                onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                data-testid="user-menu-button"
              >
                <User />
                <span className="hidden md:inline">
                  {user ? user.firstName || user.username : 'Guest'}
                </span>
                <ChevronDown className="text-sm" />
              </Button>
              
              {isUserMenuOpen && (
                <div className="absolute right-0 top-full mt-2 w-48 bg-card shadow-xl rounded-lg border border-border z-50">
                  {user ? (
                    <>
                      <Link href="/profile">
                        <div className="block px-4 py-2 hover:bg-muted transition-colors text-card-foreground">
                          My Account
                        </div>
                      </Link>
                      <Link href="/orders">
                        <div className="block px-4 py-2 hover:bg-muted transition-colors text-card-foreground">
                          My Orders
                        </div>
                      </Link>
                      <Link href="/downloads">
                        <div className="block px-4 py-2 hover:bg-muted transition-colors text-card-foreground">
                          Downloads
                        </div>
                      </Link>
                      {user.role === 'admin' && (
                        <Link href="/admin">
                          <div className="block px-4 py-2 hover:bg-muted transition-colors text-card-foreground">
                            Admin Dashboard
                          </div>
                        </Link>
                      )}
                      <hr className="border-border" />
                      <button
                        onClick={logout}
                        className="w-full text-left px-4 py-2 hover:bg-muted text-destructive transition-colors"
                        data-testid="logout-button"
                      >
                        Sign Out
                      </button>
                    </>
                  ) : (
                    <button
                      onClick={onAuthModalOpen}
                      className="w-full text-left px-4 py-2 hover:bg-muted transition-colors text-card-foreground"
                      data-testid="signin-button"
                    >
                      Sign In
                    </button>
                  )}
                </div>
              )}
            </div>

            <Button
              variant="ghost"
              size="sm"
              className="md:hidden p-2 hover:bg-primary/80"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              data-testid="mobile-menu-button"
            >
              {isMobileMenuOpen ? <X className="text-xl" /> : <Menu className="text-xl" />}
            </Button>
          </div>
        </nav>
      </div>

      {isMobileMenuOpen && (
        <div className="md:hidden bg-primary text-primary-foreground border-t border-primary/20">
          <div className="container mx-auto px-4 py-4">
            <div className="flex flex-col space-y-4">
              <button 
                onClick={() => {
                  scrollToSection('home');
                  setIsMobileMenuOpen(false);
                }}
                className="py-2 hover:text-accent transition-colors text-left"
              >
                Home
              </button>
              <button 
                onClick={() => {
                  scrollToSection('products');
                  setIsMobileMenuOpen(false);
                }}
                className="py-2 hover:text-accent transition-colors text-left"
              >
                Books
              </button>
              <button 
                onClick={() => {
                  scrollToSection('audio');
                  setIsMobileMenuOpen(false);
                }}
                className="py-2 hover:text-accent transition-colors text-left"
              >
                Audio
              </button>
              <button 
                onClick={() => {
                  scrollToSection('about');
                  setIsMobileMenuOpen(false);
                }}
                className="py-2 hover:text-accent transition-colors text-left"
              >
                About
              </button>
              <button 
                onClick={() => {
                  scrollToSection('contact');
                  setIsMobileMenuOpen(false);
                }}
                className="py-2 hover:text-accent transition-colors text-left"
              >
                Contact
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
