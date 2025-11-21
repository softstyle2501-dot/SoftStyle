import { Layout } from "@/components/layout/layout";
import heroImg from "@assets/generated_images/soft_pastel_aesthetic_fashion_hero_background.png";

export default function About() {
  return (
    <Layout>
      <div className="relative h-[40vh] overflow-hidden flex items-center justify-center">
         <img 
            src={heroImg} 
            alt="About SoftStyle" 
            className="absolute inset-0 w-full h-full object-cover opacity-50"
          />
        <div className="absolute inset-0 bg-primary/20 mix-blend-multiply"></div>
        <h1 className="relative z-10 text-5xl md:text-6xl font-serif font-bold text-white drop-shadow-md">About Us</h1>
      </div>

      <div className="max-w-3xl mx-auto px-4 md:px-8 py-16 space-y-16">
        <section className="text-center space-y-6">
          <h2 className="text-3xl font-serif font-bold text-primary">About SoftStyle</h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            SoftStyle is a small Indian fashion brand created to bring beautiful, aesthetic, trendy products at affordable prices.
            We focus on soft pastels, minimal designs, and cute essentials that make everyday style effortless and joyful.
          </p>
        </section>

        <div className="grid md:grid-cols-2 gap-12">
          <section className="bg-secondary/30 p-8 rounded-2xl border border-secondary space-y-4">
            <h3 className="text-xl font-serif font-bold">Our Mission</h3>
            <p className="text-muted-foreground">
              To make aesthetic fashion accessible, trustworthy, and budget-friendly for everyone.
            </p>
          </section>

          <section className="bg-secondary/30 p-8 rounded-2xl border border-secondary space-y-4">
            <h3 className="text-xl font-serif font-bold">What We Believe</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li className="flex items-center gap-2">✨ Good quality should be affordable</li>
              <li className="flex items-center gap-2">✨ Style should be soft, simple and aesthetic</li>
              <li className="flex items-center gap-2">✨ Customers deserve honesty and fast support</li>
            </ul>
          </section>
        </div>

        <section className="text-center bg-primary/5 p-10 rounded-3xl border border-primary/10">
          <h2 className="text-3xl font-serif font-bold mb-8">Why Choose SoftStyle?</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              "Curated with love",
              "New drops every week",
              "Student-friendly prices",
              "COD available India-wide"
            ].map((item, i) => (
              <div key={i} className="flex flex-col items-center justify-center space-y-2 p-4 bg-white rounded-xl shadow-sm">
                <span className="text-2xl">🌸</span>
                <span className="font-medium text-sm md:text-base">{item}</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </Layout>
  );
}
