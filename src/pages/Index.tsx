import { ArrowRight, Truck, Shield, Headphones, Zap, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import ProductCard from '@/components/ProductCard';
import { products } from '@/data/products';

const Index = () => {
  const featuredProducts = products.filter(p => p.badge).slice(0, 4);
  const categories = [
    { name: 'Gaming', icon: '🎮', color: 'bg-brand-peach', count: 2 },
    { name: 'Professional', icon: '💼', color: 'bg-brand-lavender', count: 2 },
    { name: 'Ultrabook', icon: '✨', color: 'bg-brand-sky', count: 2 },
    { name: '2-in-1', icon: '🔄', color: 'bg-brand-mint', count: 1 },
  ];

  const features = [
    { icon: Truck, title: 'Free Shipping', desc: 'On orders over $99' },
    { icon: Shield, title: '2-Year Warranty', desc: 'Extended protection' },
    { icon: Headphones, title: '24/7 Support', desc: 'Always here for you' },
    { icon: Zap, title: 'Fast Delivery', desc: '2-3 business days' },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-brand-mint/20 to-brand-lavender/30">
        <div className="container mx-auto px-4 py-16 md:py-24">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 animate-fade-in">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-orange-light text-brand-orange rounded-full text-sm font-medium">
                <Zap className="h-4 w-4" />
                New Arrivals 2024
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
                Find Your Perfect
                <span className="text-gradient block">Laptop Today</span>
              </h1>
              <p className="text-lg text-muted-foreground max-w-lg">
                Discover premium laptops from top brands. Use our AI assistant to find, compare, and purchase—all through simple conversation.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/shop">
                  <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-glow transition-all duration-300">
                    Shop Now
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Button size="lg" variant="outline" className="border-border hover:bg-muted">
                  Chat with AI
                </Button>
              </div>
              
              {/* Stats */}
              <div className="flex gap-8 pt-4">
                {[
                  { value: '50K+', label: 'Happy Customers' },
                  { value: '100+', label: 'Laptop Models' },
                  { value: '4.9', label: 'Average Rating' },
                ].map((stat, i) => (
                  <div key={i} className="text-center md:text-left">
                    <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Hero Image */}
            <div className="relative animate-fade-in" style={{ animationDelay: '200ms' }}>
              <div className="relative z-10">
                <img
                  src="https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800&h=600&fit=crop"
                  alt="Premium Laptop"
                  className="rounded-2xl shadow-soft-lg"
                />
              </div>
              {/* Floating badges */}
              <div className="absolute -top-4 -right-4 bg-card p-4 rounded-xl shadow-soft animate-bounce-soft">
                <p className="text-2xl font-bold text-brand-orange">-25%</p>
                <p className="text-xs text-muted-foreground">Flash Sale</p>
              </div>
              <div className="absolute -bottom-4 -left-4 bg-card p-4 rounded-xl shadow-soft">
                <p className="text-sm font-medium text-foreground">Free Shipping</p>
                <p className="text-xs text-muted-foreground">On all orders</p>
              </div>
            </div>
          </div>
        </div>

        {/* Wave decoration */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 100" className="w-full h-auto fill-background">
            <path d="M0,50 C360,100 720,0 1080,50 C1260,75 1380,25 1440,50 L1440,100 L0,100 Z" />
          </svg>
        </div>
      </section>

      {/* Features Bar */}
      <section className="py-8 border-b border-border">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {features.map((feature, i) => (
              <div
                key={i}
                className="flex items-center gap-3 animate-fade-in"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <div className="p-2 bg-primary/10 rounded-lg">
                  <feature.icon className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium text-foreground text-sm">{feature.title}</p>
                  <p className="text-xs text-muted-foreground">{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-foreground">Shop by Category</h2>
              <p className="text-muted-foreground mt-1">Find the perfect laptop for your needs</p>
            </div>
            <Link to="/shop" className="hidden md:flex items-center gap-1 text-primary hover:underline">
              View All
              <ChevronRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {categories.map((cat, i) => (
              <Link
                key={cat.name}
                to="/shop"
                className={`group p-6 rounded-2xl ${cat.color} hover-lift animate-fade-in`}
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <span className="text-4xl">{cat.icon}</span>
                <h3 className="mt-4 font-semibold text-foreground group-hover:text-primary transition-colors">
                  {cat.name}
                </h3>
                <p className="text-sm text-muted-foreground">{cat.count} Products</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-foreground">Featured Laptops</h2>
              <p className="text-muted-foreground mt-1">Top picks from our collection</p>
            </div>
            <Link to="/shop" className="flex items-center gap-1 text-primary hover:underline">
              View All
              <ChevronRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-primary to-brand-mint-dark p-8 md:p-12 text-primary-foreground">
            <div className="relative z-10 max-w-2xl">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Need Help Choosing?
              </h2>
              <p className="text-lg opacity-90 mb-6">
                Our AI shopping assistant can help you find the perfect laptop. Just tell it what you need and let it guide you through the entire purchase!
              </p>
              <Button size="lg" className="bg-background text-foreground hover:bg-background/90">
                Start Chatting
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
            {/* Decorative circles */}
            <div className="absolute -right-20 -top-20 w-60 h-60 bg-white/10 rounded-full" />
            <div className="absolute -right-10 -bottom-20 w-40 h-40 bg-white/10 rounded-full" />
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-16 bg-muted/50">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3">
            Stay Updated
          </h2>
          <p className="text-muted-foreground mb-6 max-w-md mx-auto">
            Subscribe to get exclusive deals, new arrivals, and tech tips.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg bg-card border border-border focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <Button className="bg-primary hover:bg-primary/90">
              Subscribe
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
