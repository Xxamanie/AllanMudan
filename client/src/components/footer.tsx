import { Cross, Facebook, Youtube, Instagram, Twitter, PlaneTakeoff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

export default function Footer() {
  const [email, setEmail] = useState("");
  const { toast } = useToast();

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      toast({
        title: "Subscribed!",
        description: "Thank you for subscribing to our newsletter.",
      });
      setEmail("");
    }
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-primary text-primary-foreground py-12" id="contact">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center">
                <Cross className="text-accent-foreground" />
              </div>
              <span className="text-xl font-bold">Allan Mudan Ministries</span>
            </div>
            <p className="opacity-90 mb-4">
              Empowering believers through spiritual literature and teachings.
            </p>
            <div className="flex space-x-4">
              <a href="#facebook" className="hover:text-accent transition-colors" data-testid="facebook-link">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#youtube" className="hover:text-accent transition-colors" data-testid="youtube-link">
                <Youtube className="w-5 h-5" />
              </a>
              <a href="#instagram" className="hover:text-accent transition-colors" data-testid="instagram-link">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#twitter" className="hover:text-accent transition-colors" data-testid="twitter-link">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 opacity-90">
              <li>
                <button 
                  onClick={() => scrollToSection('home')}
                  className="hover:text-accent transition-colors"
                  data-testid="footer-home-link"
                >
                  Home
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('products')}
                  className="hover:text-accent transition-colors"
                  data-testid="footer-products-link"
                >
                  Books & Resources
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('audio')}
                  className="hover:text-accent transition-colors"
                  data-testid="footer-audio-link"
                >
                  Audio Teachings
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('about')}
                  className="hover:text-accent transition-colors"
                  data-testid="footer-about-link"
                >
                  About Pastor Allan
                </button>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Support</h4>
            <ul className="space-y-2 opacity-90">
              <li><a href="#contact" className="hover:text-accent transition-colors">Contact Us</a></li>
              <li><a href="#faq" className="hover:text-accent transition-colors">FAQ</a></li>
              <li><a href="#shipping" className="hover:text-accent transition-colors">Shipping Info</a></li>
              <li><a href="#returns" className="hover:text-accent transition-colors">Returns Policy</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Stay Connected</h4>
            <p className="opacity-90 mb-4">Subscribe for new releases and spiritual insights</p>
            <form onSubmit={handleNewsletterSubmit} className="flex">
              <Input
                type="email"
                placeholder="Your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 bg-primary-foreground text-foreground rounded-r-none"
                data-testid="newsletter-email"
              />
              <Button 
                type="submit"
                className="bg-accent hover:bg-accent/90 text-accent-foreground px-4 rounded-l-none"
                data-testid="newsletter-submit"
              >
                <PlaneTakeoff className="w-4 h-4" />
              </Button>
            </form>
          </div>
        </div>
        
        <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center opacity-90">
          <p>&copy; 2024 Allan Mudan Ministries. All rights reserved.</p>
          <div className="flex justify-center space-x-6 mt-4">
            <a href="#privacy" className="text-sm hover:text-accent transition-colors">Privacy Policy</a>
            <a href="#terms" className="text-sm hover:text-accent transition-colors">Terms of Service</a>
            <a href="#cookies" className="text-sm hover:text-accent transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
