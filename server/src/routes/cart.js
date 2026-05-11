import express from "express";
import mongoose from "mongoose";
import { requireAuth } from "../middleware/auth.js";
import { Cart } from "../models/Cart.js";
import { Product } from "../models/Product.js";
import { badRequest, notFound } from "../utils/httpErrors.js";

export const cartRouter = express.Router();

cartRouter.use(requireAuth);

async function getOrCreateCart(userId) {
  const existing = await Cart.findOne({ user: userId });
  if (existing) return existing;
  return Cart.create({ user: userId, items: [] });
}

cartRouter.get("/", async (req, res, next) => {
  try {
    const cart = await getOrCreateCart(req.user._id);
    const populated = await cart.populate("items.product");
    res.json({ cart: populated });
  } catch (e) {
    next(e);
  }
});

cartRouter.post("/items", async (req, res, next) => {
  try {
    const { productId, quantity } = req.body || {};
    if (!productId) throw badRequest("productId is required");
    const qty = Math.max(1, Number(quantity || 1));

    if (!mongoose.isValidObjectId(productId)) throw badRequest("Invalid productId");
    const product = await Product.findById(productId).lean();
    if (!product) throw notFound("Product not found");

    const cart = await getOrCreateCart(req.user._id);
    const existing = cart.items.find((it) => String(it.product) === String(product._id));
    if (existing) {
      existing.quantity = Math.min(999, existing.quantity + qty);
    } else {
      cart.items.push({ product: product._id, quantity: qty, priceAtAdd: product.price });
    }
    await cart.save();

    const populated = await cart.populate("items.product");
    res.json({ cart: populated });
  } catch (e) {
    next(e);
  }
});

cartRouter.patch("/items/:itemId", async (req, res, next) => {
  try {
    const { quantity } = req.body || {};
    const qty = Number(quantity);
    if (!Number.isFinite(qty) || qty < 1) throw badRequest("quantity must be >= 1");

    const cart = await getOrCreateCart(req.user._id);
    const item = cart.items.id(req.params.itemId);
    if (!item) throw notFound("Cart item not found");
    item.quantity = Math.min(999, qty);
    await cart.save();

    const populated = await cart.populate("items.product");
    res.json({ cart: populated });
  } catch (e) {
    next(e);
  }
});

cartRouter.delete("/items/:itemId", async (req, res, next) => {
  try {
    const cart = await getOrCreateCart(req.user._id);
    const item = cart.items.id(req.params.itemId);
    if (!item) throw notFound("Cart item not found");
    item.deleteOne();
    await cart.save();

    const populated = await cart.populate("items.product");
    res.json({ cart: populated });
  } catch (e) {
    next(e);
  }
});

