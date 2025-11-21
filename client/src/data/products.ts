import tshirtImg from "@assets/generated_images/pastel_pink_oversized_tee_shirt_product_shot.png";
import bagImg from "@assets/generated_images/korean_mini_sling_bag_product_shot.png";
import necklaceImg from "@assets/generated_images/layered_gold_necklace_accessory_product_shot.png";
import lipglossImg from "@assets/generated_images/pastel_lip_gloss_beauty_product_shot.png";
import { Product } from "@/lib/cart-context";

export const products: Product[] = [
  // Clothes
  {
    id: "c1",
    name: "Oversized Tee",
    price: 350,
    category: "Clothes",
    image: tshirtImg,
    description: "Soft cotton oversized tee in pastel pink.",
    badged: true,
  },
  {
    id: "c2",
    name: "Ribbed Top",
    price: 299,
    category: "Clothes",
    image: tshirtImg, // Reusing for demo
    description: "Fitted ribbed top, perfect for layering.",
  },
  {
    id: "c3",
    name: "Cotton Kurti",
    price: 399,
    category: "Clothes",
    image: tshirtImg, // Reusing for demo
    description: "Breathable cotton kurti with minimal embroidery.",
  },
  // Bags
  {
    id: "b1",
    name: "Korean Mini Sling",
    price: 499,
    category: "Bags",
    image: bagImg,
    description: "Cute and compact sling bag for daily essentials.",
    badged: true,
  },
  {
    id: "b2",
    name: "Pastel Tote Bag",
    price: 250,
    category: "Bags",
    image: bagImg, // Reusing for demo
    description: "Spacious tote in soft peach color.",
  },
  // Accessories
  {
    id: "a1",
    name: "Layered Necklace",
    price: 149,
    category: "Accessories",
    image: necklaceImg,
    description: "Gold-plated layered necklace set.",
  },
  {
    id: "a2",
    name: "Jhumka Set",
    price: 89,
    category: "Accessories",
    image: necklaceImg, // Reusing for demo
    description: "Traditional jhumkas with a modern twist.",
  },
  // Beauty
  {
    id: "be1",
    name: "Lip Gloss",
    price: 120,
    category: "Beauty",
    image: lipglossImg,
    description: "Hydrating lip gloss with a subtle tint.",
    badged: true,
  },
  {
    id: "be2",
    name: "Body Mist",
    price: 199,
    category: "Beauty",
    image: lipglossImg, // Reusing for demo
    description: "Fresh floral scent that lasts all day.",
  },
];
