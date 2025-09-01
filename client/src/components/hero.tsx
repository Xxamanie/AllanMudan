import { Book, Headphones } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="hero-gradient py-20 relative overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center text-primary-foreground">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
            Spiritual Growth Through <span className="text-accent">Divine Literature</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 opacity-90 leading-relaxed">
            Discover transformative books, audio teachings, and digital resources to deepen your faith journey
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
              size="lg"
              className="bg-accent hover:bg-accent/90 text-accent-foreground px-8 py-4 text-lg font-semibold shadow-lg"
              onClick={() => scrollToSection('products')}
              data-testid="browse-books-button"
            >
              <Book className="mr-2" />
              Browse Books
            </Button>
            <Button 
              size="lg"
              variant="outline"
              className="bg-primary-foreground/20 hover:bg-primary-foreground/30 text-primary-foreground px-8 py-4 text-lg font-semibold border-primary-foreground/30"
              onClick={() => scrollToSection('audio')}
              data-testid="listen-teachings-button"
            >
              <Headphones className="mr-2" />
              Listen to Teachings
            </Button>
          </div>
        </div>
      </div>
      <div className="absolute inset-0 bg-black/20"></div>
    </section>
  );
}
