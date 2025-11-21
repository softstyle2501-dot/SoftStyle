import { Link } from "wouter";
import { Instagram, Facebook, Twitter, Mail, MapPin, Phone } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-secondary/30 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <div className="col-span-1 md:col-span-1 space-y-4">
            <Link href="/">
              <a className="text-2xl font-serif font-bold text-primary">SoftStyle.</a>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Bringing you affordable, aesthetic trends that make everyday style effortless and joyful.
            </p>
            <div className="flex space-x-4 pt-2">
              <a href="#" className="bg-white p-2 rounded-full text-primary hover:bg-primary hover:text-white transition-all shadow-sm">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="bg-white p-2 rounded-full text-primary hover:bg-primary hover:text-white transition-all shadow-sm">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="bg-white p-2 rounded-full text-primary hover:bg-primary hover:text-white transition-all shadow-sm">
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-serif font-medium text-lg mb-4">Shop</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/shop"><a className="hover:text-primary transition-colors">New Arrivals</a></Link></li>
              <li><Link href="/shop"><a className="hover:text-primary transition-colors">Clothing</a></Link></li>
              <li><Link href="/shop"><a className="hover:text-primary transition-colors">Accessories</a></Link></li>
              <li><Link href="/shop"><a className="hover:text-primary transition-colors">Sale</a></Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif font-medium text-lg mb-4">Help</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/contact"><a className="hover:text-primary transition-colors">Contact Us</a></Link></li>
              <li><Link href="/about"><a className="hover:text-primary transition-colors">About Us</a></Link></li>
              <li><a href="#" className="hover:text-primary transition-colors">Shipping & Returns</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">FAQ</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif font-medium text-lg mb-4">Newsletter</h4>
            <p className="text-sm text-muted-foreground mb-4">
              Subscribe to get 10% off your first order.
            </p>
            <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Your email" 
                className="flex-1 bg-white border-none rounded-full px-4 py-2 text-sm focus:ring-1 focus:ring-primary"
              />
              <button className="bg-primary text-white px-4 py-2 rounded-full text-sm hover:bg-primary/90 transition-colors">
                Join
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-primary/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <p>&copy; 2024 SoftStyle. All rights reserved.</p>
          <div className="flex space-x-6">
            <a href="#" className="hover:text-foreground">Privacy Policy</a>
            <a href="#" className="hover:text-foreground">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
