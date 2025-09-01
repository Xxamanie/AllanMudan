import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { CheckCircle, Filter, Play, Share, Download, Info, Mail } from "lucide-react";
import Header from "@/components/header";
import Hero from "@/components/hero";
import ProductCard from "@/components/product-card";
import CartOverlay from "@/components/cart-overlay";
import AuthModal from "@/components/auth-modal";
import Footer from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
// import { Currency } from "@/lib/currency";
type Currency = 'GBP' | 'USD' | 'NGN';

export default function Home() {
  const [currency, setCurrency] = useState<Currency>("GBP");
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [sortOption, setSortOption] = useState("popular");
  const [categoryFilter, setCategoryFilter] = useState<string[]>([]);
  const [formatFilter, setFormatFilter] = useState<string[]>([]);

  const { data: featuredProducts = [] } = useQuery({
    queryKey: ["/api/products", { featured: true }],
  });

  const { data: allProducts = [] } = useQuery({
    queryKey: ["/api/products"],
  });

  const filteredProducts = (allProducts as any[]).filter((product: any) => {
    if (categoryFilter.length > 0 && !categoryFilter.includes(product.category)) {
      return false;
    }
    if (formatFilter.length > 0 && !formatFilter.includes(product.format)) {
      return false;
    }
    return true;
  });

  const handleCategoryChange = (category: string, checked: boolean) => {
    if (checked) {
      setCategoryFilter(prev => [...prev, category]);
    } else {
      setCategoryFilter(prev => prev.filter(c => c !== category));
    }
  };

  const handleFormatChange = (format: string, checked: boolean) => {
    if (checked) {
      setFormatFilter(prev => [...prev, format]);
    } else {
      setFormatFilter(prev => prev.filter(f => f !== format));
    }
  };

  const clearFilters = () => {
    setCategoryFilter([]);
    setFormatFilter([]);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header 
        currency={currency} 
        setCurrency={setCurrency} 
        onAuthModalOpen={() => setIsAuthModalOpen(true)} 
      />
      
      <Hero />

      {/* Featured Products */}
      <section className="py-16 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
              Featured Spiritual Resources
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Handpicked collection of transformative books and teachings to guide your spiritual journey
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {(featuredProducts as any[]).map((product: any) => (
              <ProductCard 
                key={product.id} 
                product={product} 
                currency={currency} 
              />
            ))}
          </div>
        </div>
      </section>

      {/* Product Catalog */}
      <section id="products" className="py-16">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Filters Sidebar */}
            <div className="lg:w-1/4">
              <div className="bg-card rounded-xl shadow-lg p-6 sticky top-24">
                <h3 className="text-xl font-semibold mb-6 text-card-foreground" data-testid="filter-title">
                  Filter Products
                </h3>
                
                {/* Category Filter */}
                <div className="mb-6">
                  <h4 className="font-medium mb-3 text-card-foreground">Category</h4>
                  <div className="space-y-2">
                    {["books", "audio", "digital"].map((category) => (
                      <div key={category} className="flex items-center space-x-2">
                        <Checkbox
                          id={category}
                          checked={categoryFilter.includes(category)}
                          onCheckedChange={(checked) => handleCategoryChange(category, checked as boolean)}
                          data-testid={`filter-category-${category}`}
                        />
                        <label htmlFor={category} className="text-sm font-medium capitalize">
                          {category === "books" ? "Books" : category === "audio" ? "Audio Teachings" : "Digital Resources"}
                        </label>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Format Filter */}
                <div className="mb-6">
                  <h4 className="font-medium mb-3 text-card-foreground">Format</h4>
                  <div className="space-y-2">
                    {["ebook", "physical", "bundle", "audio"].map((format) => (
                      <div key={format} className="flex items-center space-x-2">
                        <Checkbox
                          id={format}
                          checked={formatFilter.includes(format)}
                          onCheckedChange={(checked) => handleFormatChange(format, checked as boolean)}
                          data-testid={`filter-format-${format}`}
                        />
                        <label htmlFor={format} className="text-sm font-medium capitalize">
                          {format === "ebook" ? "Digital Download" : format === "physical" ? "Physical Copy" : format}
                        </label>
                      </div>
                    ))}
                  </div>
                </div>

                <Button 
                  variant="destructive" 
                  className="w-full"
                  onClick={clearFilters}
                  data-testid="clear-filters-button"
                >
                  <Filter className="mr-2 w-4 h-4" />
                  Clear Filters
                </Button>
              </div>
            </div>

            {/* Products Grid */}
            <div className="lg:w-3/4">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-3xl font-bold text-primary">All Products</h2>
                <div className="flex items-center space-x-4">
                  <span className="text-muted-foreground">Sort by:</span>
                  <Select value={sortOption} onValueChange={setSortOption}>
                    <SelectTrigger className="w-48" data-testid="sort-selector">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="popular">Most Popular</SelectItem>
                      <SelectItem value="newest">Newest First</SelectItem>
                      <SelectItem value="price-low">Price: Low to High</SelectItem>
                      <SelectItem value="price-high">Price: High to Low</SelectItem>
                      <SelectItem value="rating">Highest Rated</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredProducts.map((product: any) => (
                  <ProductCard 
                    key={product.id} 
                    product={product} 
                    currency={currency} 
                  />
                ))}
              </div>

              {filteredProducts.length === 0 && (
                <div className="text-center py-12">
                  <p className="text-muted-foreground text-lg">No products found matching your filters.</p>
                  <Button 
                    variant="outline" 
                    className="mt-4"
                    onClick={clearFilters}
                  >
                    Clear Filters
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Audio Teachings */}
      <section id="audio" className="py-16 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Audio Teachings</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Listen to inspiring sermons and teachings from Allan Mudan
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="bg-card rounded-xl shadow-lg overflow-hidden">
              <div className="aspect-video bg-black flex items-center justify-center text-white relative">
                <div className="text-center">
                  <Play className="w-16 h-16 mb-4 text-white/80 mx-auto" />
                  <p className="text-lg">YouTube Playlist Integration</p>
                  <p className="text-sm opacity-80">Latest Sermons & Teachings</p>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2">Featured Teaching: Walking in Faith</h3>
                <p className="text-muted-foreground mb-4">
                  A powerful message about trusting God's plan even in uncertain times.
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <Button className="bg-primary text-primary-foreground" data-testid="play-video-button">
                      <Play className="mr-2 w-4 h-4" />
                      Play
                    </Button>
                    <span className="text-sm text-muted-foreground">12:34 duration</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button variant="ghost" size="icon" data-testid="share-video-button">
                      <Share className="w-4 h-4" />
                    </Button>
                    <Button variant="ghost" size="icon" data-testid="download-audio-button">
                      <Download className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <img 
                  src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400" 
                  alt="Allan Mudan - Ministry Leader" 
                  className="rounded-xl shadow-lg w-full"
                />
              </div>
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-primary mb-6">About Allan Mudan</h2>
                <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                  With over 15 years of ministry experience, Allan Mudan has dedicated his life to sharing God's word through powerful teachings and transformative literature. His passion for spiritual growth has touched thousands of lives worldwide.
                </p>
                <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                  Through this platform, Pastor Allan makes his comprehensive library of spiritual resources available to believers seeking deeper understanding and practical application of biblical principles.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button className="bg-primary hover:bg-primary/90 text-primary-foreground" data-testid="learn-more-button">
                    <Info className="mr-2 w-4 h-4" />
                    Learn More
                  </Button>
                  <Button variant="outline" data-testid="contact-pastor-button">
                    <Mail className="mr-2 w-4 h-4" />
                    Contact Pastor Allan
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">What People Are Saying</h2>
            <p className="text-lg text-muted-foreground">Testimonies from our spiritual community</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                content: "The teachings have completely transformed my prayer life and relationship with God. Highly recommended!",
                name: "Sarah Johnson",
                location: "London, UK",
              },
              {
                content: "Allan's books provide practical wisdom that I can apply in my daily walk with Christ. Life-changing!",
                name: "Michael Thompson",
                location: "Manchester, UK",
              },
              {
                content: "The audio series on prayer has been a blessing to my entire family. We listen together every evening.",
                name: "Grace Adebayo",
                location: "Lagos, Nigeria",
              },
            ].map((testimonial, index) => (
              <div key={index} className="bg-card p-6 rounded-xl shadow-lg">
                <div className="flex text-accent mb-4">
                  {[...Array(5)].map((_, i) => (
                    <span key={i}>★</span>
                  ))}
                </div>
                <p className="text-card-foreground mb-4 italic">"{testimonial.content}"</p>
                <div className="flex items-center">
                  <img 
                    src={`https://images.unsplash.com/photo-150700321116${index + 9}-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=60&h=60`} 
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover mr-4"
                  />
                  <div>
                    <p className="font-semibold">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
      <CartOverlay currency={currency} />
      <AuthModal isOpen={isAuthModalOpen} onClose={() => setIsAuthModalOpen(false)} />
    </div>
  );
}
