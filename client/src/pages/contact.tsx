import { Layout } from "@/components/layout/layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Phone, Mail, Instagram, MessageCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useForm } from "react-hook-form";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const formSchema = z.object({
  name: z.string().min(2, {
    message: "Name must be at least 2 characters.",
  }),
  email: z.string().email({
    message: "Please enter a valid email address.",
  }),
  message: z.string().min(10, {
    message: "Message must be at least 10 characters.",
  }),
});

export default function Contact() {
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values);
    toast({
      title: "Message Sent!",
      description: "We'll get back to you as soon as possible.",
    });
    form.reset();
  }

  return (
    <Layout>
      <div className="bg-secondary/30 py-12">
        <div className="max-w-7xl mx-auto px-4 md:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">Contact Us</h1>
          <p className="text-muted-foreground">We'd love to hear from you!</p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 md:px-8 py-16">
        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-3xl font-serif font-bold text-primary">Get in Touch</h2>
              <p className="text-muted-foreground">
                Have a question about your order or want to say hi? 
                Drop us a message or connect on social media.
              </p>
            </div>

            <div className="grid gap-6">
              <a href="https://wa.me/1234567890" target="_blank" className="flex items-center p-4 bg-green-50 text-green-700 rounded-xl border border-green-100 hover:bg-green-100 transition-colors group">
                <div className="w-12 h-12 bg-green-200 rounded-full flex items-center justify-center mr-4 group-hover:scale-110 transition-transform">
                  <MessageCircle className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-medium text-lg">WhatsApp Order</h3>
                  <p className="text-sm opacity-80">Chat with us instantly</p>
                </div>
              </a>

              <a href="mailto:hello@softstyle.in" className="flex items-center p-4 bg-blue-50 text-blue-700 rounded-xl border border-blue-100 hover:bg-blue-100 transition-colors group">
                 <div className="w-12 h-12 bg-blue-200 rounded-full flex items-center justify-center mr-4 group-hover:scale-110 transition-transform">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-medium text-lg">Email Support</h3>
                  <p className="text-sm opacity-80">hello@softstyle.in</p>
                </div>
              </a>

              <a href="https://instagram.com/softstyle.in" className="flex items-center p-4 bg-pink-50 text-pink-700 rounded-xl border border-pink-100 hover:bg-pink-100 transition-colors group">
                 <div className="w-12 h-12 bg-pink-200 rounded-full flex items-center justify-center mr-4 group-hover:scale-110 transition-transform">
                  <Instagram className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-medium text-lg">Instagram</h3>
                  <p className="text-sm opacity-80">@softstyle.in</p>
                </div>
              </a>
            </div>

            <div className="bg-secondary/50 p-6 rounded-xl text-center">
              <h4 className="font-medium mb-2">🚚 COD Notice</h4>
              <p className="text-sm text-muted-foreground">
                Cash on Delivery is available India-wide. Please allow 3-5 days for delivery.
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-border">
            <h3 className="text-2xl font-serif font-bold mb-6">Send a Message</h3>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Name</FormLabel>
                      <FormControl>
                        <Input placeholder="Your name" {...field} className="rounded-xl bg-secondary/10 border-transparent focus:bg-white" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email</FormLabel>
                      <FormControl>
                        <Input placeholder="your@email.com" {...field} className="rounded-xl bg-secondary/10 border-transparent focus:bg-white" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Message</FormLabel>
                      <FormControl>
                        <Textarea placeholder="How can we help?" {...field} className="min-h-[150px] rounded-xl bg-secondary/10 border-transparent focus:bg-white resize-none" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" className="w-full rounded-full h-12 text-base">
                  Send Message
                </Button>
              </form>
            </Form>
          </div>
        </div>
      </div>
    </Layout>
  );
}
