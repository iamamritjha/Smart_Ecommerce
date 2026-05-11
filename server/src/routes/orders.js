import express from "express";
import { requireAuth } from "../middleware/auth.js";
import { Cart } from "../models/Cart.js";
import { Order } from "../models/Order.js";
import { badRequest } from "../utils/httpErrors.js";

export const ordersRouter = express.Router();

ordersRouter.use(requireAuth);

ordersRouter.get("/", async (req, res, next) => {
  try {
    const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 }).lean();
    res.json({ items: orders });
  } catch (e) {
    next(e);
  }
});

ordersRouter.post("/", async (req, res, next) => {
  try {
    const cart = await Cart.findOne({ user: req.user._id }).lean();
    if (!cart || cart.items.length === 0) throw badRequest("Cart is empty");

    const products = cart.items.map((it) => ({
      product: it.product,
      quantity: it.quantity,
      price: it.priceAtAdd,
    }));
    const totalPrice = products.reduce((sum, p) => sum + p.price * p.quantity, 0);

    const order = await Order.create({
      user: req.user._id,
      products,
      totalPrice,
      status: "pending",
    });

    await Cart.updateOne({ user: req.user._id }, { $set: { items: [] } });

    res.status(201).json({ order });
  } catch (e) {
    next(e);
  }
});

