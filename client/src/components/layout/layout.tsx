import { Navbar } from "./navbar";
import { Footer } from "./footer";
import { CartProvider } from "@/lib/cart-context";

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <CartProvider>
      <div className="min-h-screen bg-background font-sans flex flex-col">
        <Navbar />
        <main className="flex-1 pt-[72px]">
          {children}
        </main>
        <Footer />
      </div>
    </CartProvider>
  );
}
