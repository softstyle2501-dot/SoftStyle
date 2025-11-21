import { Layout } from "@/components/layout/layout";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/ui/product-card";
import { products } from "@/data/products";
import { ArrowRight, CheckCircle2, Truck, ShieldCheck, Sparkles, Instagram } from "lucide-react";
import { Link } from "wouter";
import heroImg from "@assets/generated_images/soft_pastel_aesthetic_fashion_hero_background.png";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

export default function Home() {
  const newArrivals = products.slice(0, 4);

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src={heroImg} 
            alt="Soft Aesthetic Fashion" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-white/80 via-white/40 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent"></div>
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 w-full flex flex-col items-start space-y-6">
          <div className="animate-in slide-in-from-bottom-10 duration-700 fade-in">
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium tracking-wider uppercase mb-4">
              New Collection 2025
            </span>
            <h1 className="text-5xl md:text-7xl font-serif font-bold text-foreground leading-[1.1] mb-4">
              Affordable <br/>
              <span className="text-primary">Aesthetic</span> Trends
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-md mb-8 leading-relaxed">
              Curated soft, minimal, and premium fashion essentials for everyone. 
              Elevate your everyday style effortlessly.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/shop">
                <Button size="lg" className="rounded-full text-lg h-12 px-8 shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all">
                  Shop Now
                </Button>
              </Link>
              <Link href="/shop">
                <Button size="lg" variant="outline" className="rounded-full text-lg h-12 px-8 bg-white/50 backdrop-blur-sm border-white hover:bg-white">
                  New Arrivals
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features / Why Shop With Us */}
      <section className="py-16 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Truck, title: "Fast Delivery", desc: "Within 3-5 days across India" },
              { icon: CheckCircle2, title: "COD Available", desc: "Pay when you receive it" },
              { icon: ShieldCheck, title: "Trusted Quality", desc: "Handpicked premium items" },
              { icon: Sparkles, title: "Affordable", desc: "Student friendly pricing" },
            ].map((feature, i) => (
              <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-secondary flex flex-col items-center text-center hover:shadow-md transition-all group">
                <div className="w-12 h-12 bg-secondary/50 rounded-full flex items-center justify-center mb-4 text-primary group-hover:scale-110 transition-transform">
                  <feature.icon className="w-6 h-6" />
                </div>
                <h3 className="font-serif font-medium text-lg mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="py-20 max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-2">New Arrivals</h2>
            <p className="text-muted-foreground">Fresh drops you'll fall in love with.</p>
          </div>
          <Link href="/shop">
            <Button variant="link" className="text-primary hidden md:flex group">
              View All <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {newArrivals.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        
        <div className="mt-8 text-center md:hidden">
          <Link href="/shop">
            <Button variant="outline" className="rounded-full w-full">View All Products</Button>
          </Link>
        </div>
      </section>

      {/* Customer Reviews */}
      <section className="py-20 bg-gradient-to-b from-white to-secondary/30">
        <div className="max-w-7xl mx-auto px-4 md:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-12">Loved by SoftStyle Girls</h2>
          
          <Carousel className="w-full max-w-4xl mx-auto">
            <CarouselContent>
              {[
                { name: "Aditi R.", text: "The quality is amazing for the price! The oversized tee is my new favorite.", rating: 5 },
                { name: "Sneha K.", text: "Fast delivery and the packaging was so cute. Definitely buying again.", rating: 5 },
                { name: "Priya M.", text: "Finally found aesthetic jewelry that doesn't tarnish immediately. Love it!", rating: 4 },
                { name: "Riya S.", text: "The lip gloss is perfect, not sticky at all. Highly recommend!", rating: 5 },
              ].map((review, index) => (
                <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3 pl-4">
                  <div className="p-1">
                    <Card className="border-none shadow-md bg-white/80 backdrop-blur-sm">
                      <CardContent className="flex flex-col items-center p-6 text-center space-y-4">
                        <div className="flex space-x-1 text-yellow-400">
                          {[...Array(review.rating)].map((_, i) => (
                            <Sparkles key={i} className="w-4 h-4 fill-current" />
                          ))}
                        </div>
                        <p className="text-muted-foreground italic">"{review.text}"</p>
                        <div className="font-medium font-serif">{review.name}</div>
                      </CardContent>
                    </Card>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        </div>
      </section>

      {/* Instagram Preview */}
      <section className="py-16 max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex flex-col items-center justify-center text-center space-y-4 mb-10">
          <h2 className="text-2xl font-serif font-bold">@softstyle.in</h2>
          <p className="text-muted-foreground">Follow us for daily aesthetic inspo</p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[heroImg, newArrivals[0].image, newArrivals[1].image, newArrivals[3].image].map((img, i) => (
            <div key={i} className="aspect-square overflow-hidden rounded-xl relative group cursor-pointer">
              <img src={img} alt="Instagram post" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white">
                <Instagram className="w-8 h-8" />
              </div>
            </div>
          ))}
        </div>
      </section>
    </Layout>
  );
}
