import mongoose from "mongoose";

const PreferencesSchema = new mongoose.Schema(
  {
    categories: { type: [String], default: [] },
    priceRange: { type: [Number], default: [] }, // [min,max]
  },
  { _id: false }
);

const BrowsingSchema = new mongoose.Schema(
  {
    productId: { type: mongoose.Schema.Types.ObjectId, ref: "Product", required: true },
    category: { type: String },
    department: { type: String }, // men|women|unisex
    subcategory: { type: String }, // topwear|bottomwear|watches|...
    occasion: { type: String }, // single primary occasion (optional)
    viewedAt: { type: Date, default: Date.now },
  },
  { _id: false }
);

const UserSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, minlength: 2, maxlength: 80 },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true, index: true },
    passwordHash: { type: String, required: true },
    age: { type: Number, min: 13, max: 120 },
    role: { type: String, enum: ["user", "admin"], default: "user" },
    preferences: { type: PreferencesSchema, default: () => ({}) },
    browsingHistory: { type: [BrowsingSchema], default: [] },
  },
  { timestamps: true }
);

export const User = mongoose.model("User", UserSchema);

