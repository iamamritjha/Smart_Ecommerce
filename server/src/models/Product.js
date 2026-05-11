import mongoose from "mongoose";

const ProductSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 140, index: true },
    description: { type: String, default: "", maxlength: 5000 },
    price: { type: Number, required: true, min: 0 },
    // Backward-compatible category (used by earlier seed + browsing history)
    category: { type: String, required: true, trim: true, index: true },

    // Production-style taxonomy
    department: { type: String, enum: ["men", "women", "unisex"], default: "unisex", index: true },
    subcategory: { type: String, trim: true, index: true }, // e.g. topwear, bottomwear, watches, dresses
    occasions: { type: [String], default: [], index: true }, // e.g. casual, formal, party, wedding, office
    tags: { type: [String], default: [] },
    rating: { type: Number, default: 0, min: 0, max: 5, index: true },
    images: { type: [String], default: [] },
    stock: { type: Number, default: 0, min: 0 },
  },
  { timestamps: true }
);

ProductSchema.index({ name: "text", description: "text" });

export const Product = mongoose.model("Product", ProductSchema);

