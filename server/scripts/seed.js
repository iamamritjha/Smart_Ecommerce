import mongoose from "mongoose";
import bcrypt from "bcrypt";
import { env } from "../src/config/env.js";
import { User } from "../src/models/User.js";
import { Product } from "../src/models/Product.js";

async function main() {
  await mongoose.connect(env.mongoUri);

  const email = "admin@example.com";
  const existing = await User.findOne({ email }).select("_id").lean();
  if (!existing) {
    const passwordHash = await bcrypt.hash("Password123!", 12);
    await User.create({
      name: "Admin",
      email,
      passwordHash,
      role: "admin",
      age: 24,
      preferences: { categories: ["shirts", "jeans"] },
    });
    // eslint-disable-next-line no-console
    console.log("Seeded admin user:", email, "Password123!");
  }

  const count = await Product.countDocuments();
  if (count < 30) {
    await Product.deleteMany({});
    await Product.insertMany([
      // MEN - TOPWEAR
      { name: "Men Classic Oxford Shirt", price: 1299, category: "shirts", department: "men", subcategory: "topwear", occasions: ["office", "formal"], rating: 4.5, stock: 60, tags: ["cotton"], images: ["https://picsum.photos/seed/men-oxford-shirt/800/800"] },
      { name: "Men Graphic T‑Shirt", price: 699, category: "tshirts", department: "men", subcategory: "topwear", occasions: ["casual"], rating: 4.2, stock: 120, tags: ["street"], images: ["https://picsum.photos/seed/men-graphic-tee/800/800"] },
      { name: "Men Hoodie (Oversized)", price: 1999, category: "hoodies", department: "men", subcategory: "topwear", occasions: ["casual"], rating: 4.6, stock: 40, tags: ["winter"], images: ["https://picsum.photos/seed/men-hoodie/800/800"] },
      { name: "Men Kurta (Festive)", price: 1599, category: "kurtas", department: "men", subcategory: "topwear", occasions: ["wedding", "party"], rating: 4.4, stock: 35, tags: ["festive"], images: ["https://picsum.photos/seed/men-kurta/800/800"] },

      // MEN - BOTTOMWEAR
      { name: "Men Slim Fit Jeans", price: 1699, category: "jeans", department: "men", subcategory: "bottomwear", occasions: ["casual"], rating: 4.7, stock: 55, tags: ["denim"], images: ["https://picsum.photos/seed/men-jeans/800/800"] },
      { name: "Men Chinos", price: 1499, category: "pants", department: "men", subcategory: "bottomwear", occasions: ["office", "casual"], rating: 4.3, stock: 50, tags: ["smart-casual"], images: ["https://picsum.photos/seed/men-chinos/800/800"] },
      { name: "Men Formal Trousers", price: 1799, category: "trousers", department: "men", subcategory: "bottomwear", occasions: ["office", "formal"], rating: 4.4, stock: 45, tags: ["formal"], images: ["https://picsum.photos/seed/men-formal-trousers/800/800"] },

      // MEN - WATCHES
      { name: "Men Analog Watch (Leather)", price: 2499, category: "watches", department: "men", subcategory: "watches", occasions: ["office", "formal"], rating: 4.4, stock: 30, tags: ["analog"], images: ["https://picsum.photos/seed/men-watch-leather/800/800"] },
      { name: "Men Sports Watch", price: 2199, category: "watches", department: "men", subcategory: "watches", occasions: ["casual"], rating: 4.1, stock: 25, tags: ["sports"], images: ["https://picsum.photos/seed/men-sports-watch/800/800"] },

      // WOMEN - TOPWEAR
      { name: "Women Cotton Top (Solid)", price: 799, category: "tops", department: "women", subcategory: "topwear", occasions: ["casual"], rating: 4.3, stock: 80, tags: ["cotton"], images: ["https://picsum.photos/seed/women-cotton-top/800/800"] },
      { name: "Women Office Blazer", price: 2999, category: "blazers", department: "women", subcategory: "topwear", occasions: ["office", "formal"], rating: 4.5, stock: 22, tags: ["formal"], images: ["https://picsum.photos/seed/women-blazer/800/800"] },
      { name: "Women Kurti (Everyday)", price: 999, category: "kurtis", department: "women", subcategory: "topwear", occasions: ["casual", "office"], rating: 4.4, stock: 60, tags: ["ethnic"], images: ["https://picsum.photos/seed/women-kurti/800/800"] },

      // WOMEN - BOTTOMWEAR
      { name: "Women High‑Rise Jeans", price: 1799, category: "jeans", department: "women", subcategory: "bottomwear", occasions: ["casual"], rating: 4.6, stock: 45, tags: ["denim"], images: ["https://picsum.photos/seed/women-jeans/800/800"] },
      { name: "Women Palazzo Pants", price: 1299, category: "pants", department: "women", subcategory: "bottomwear", occasions: ["casual"], rating: 4.2, stock: 40, tags: ["comfort"], images: ["https://picsum.photos/seed/women-palazzo/800/800"] },
      { name: "Women Formal Trousers", price: 1899, category: "trousers", department: "women", subcategory: "bottomwear", occasions: ["office", "formal"], rating: 4.4, stock: 35, tags: ["formal"], images: ["https://picsum.photos/seed/women-formal-trousers/800/800"] },

      // WOMEN - DRESSES (OCCASION)
      { name: "Women Party Dress (Midi)", price: 2399, category: "dresses", department: "women", subcategory: "dresses", occasions: ["party"], rating: 4.5, stock: 25, tags: ["partywear"], images: ["https://picsum.photos/seed/women-party-dress/800/800"] },
      { name: "Women Maxi Dress (Vacation)", price: 2199, category: "dresses", department: "women", subcategory: "dresses", occasions: ["casual"], rating: 4.3, stock: 20, tags: ["vacation"], images: ["https://picsum.photos/seed/women-maxi-dress/800/800"] },
      { name: "Women Saree (Wedding)", price: 3999, category: "sarees", department: "women", subcategory: "dresses", occasions: ["wedding"], rating: 4.6, stock: 15, tags: ["wedding"], images: ["https://picsum.photos/seed/women-saree/800/800"] },

      // WOMEN - WATCHES
      { name: "Women Analog Watch (Rose Gold)", price: 2699, category: "watches", department: "women", subcategory: "watches", occasions: ["party", "formal"], rating: 4.4, stock: 18, tags: ["analog"], images: ["https://picsum.photos/seed/women-watch/800/800"] },

      // UNISEX
      { name: "Unisex Sneakers", price: 2799, category: "shoes", department: "unisex", subcategory: "footwear", occasions: ["casual"], rating: 4.5, stock: 35, tags: ["sneakers"], images: ["https://picsum.photos/seed/unisex-sneakers/800/800"] },
      { name: "Unisex Belt (Leather)", price: 899, category: "accessories", department: "unisex", subcategory: "accessories", occasions: ["office", "formal"], rating: 4.2, stock: 70, tags: ["leather"], images: ["https://picsum.photos/seed/unisex-belt/800/800"] }
    ]);
    // eslint-disable-next-line no-console
    console.log("Seeded clothing catalog products");
  }

  await mongoose.disconnect();
}

main().catch((e) => {
  // eslint-disable-next-line no-console
  console.error(e);
  process.exit(1);
});

