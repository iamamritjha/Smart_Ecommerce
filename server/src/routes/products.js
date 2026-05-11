import express from "express";
import { Product } from "../models/Product.js";
import { badRequest, notFound } from "../utils/httpErrors.js";
import { requireAuth, requireAdmin } from "../middleware/auth.js";
import { optionalAuth } from "../middleware/optionalAuth.js";
import { User } from "../models/User.js";

export const productsRouter = express.Router();

productsRouter.get("/", async (req, res, next) => {
  try {
    const {
      q,
      category,
      department,
      subcategory,
      occasion,
      minPrice,
      maxPrice,
      minRating,
      page = "1",
      limit = "12",
      sort = "new",
    } = req.query;

    const filters = {};

    if (q && String(q).trim()) {
      filters.$text = { $search: String(q).trim() };
    }
    if (category) filters.category = String(category).trim();
    if (department) filters.department = String(department).trim().toLowerCase();
    if (subcategory) filters.subcategory = String(subcategory).trim().toLowerCase();
    if (occasion) filters.occasions = String(occasion).trim().toLowerCase();

    if (minPrice !== undefined || maxPrice !== undefined) {
      filters.price = {};
      if (minPrice !== undefined) filters.price.$gte = Number(minPrice);
      if (maxPrice !== undefined) filters.price.$lte = Number(maxPrice);
    }

    if (minRating !== undefined) filters.rating = { $gte: Number(minRating) };

    const pageNum = Math.max(1, Number(page) || 1);
    const limitNum = Math.min(50, Math.max(1, Number(limit) || 12));
    const skip = (pageNum - 1) * limitNum;

    const sortSpec =
      sort === "price_asc"
        ? { price: 1 }
        : sort === "price_desc"
          ? { price: -1 }
          : sort === "rating"
            ? { rating: -1 }
            : { createdAt: -1 };

    const [items, total] = await Promise.all([
      Product.find(filters).sort(sortSpec).skip(skip).limit(limitNum).lean(),
      Product.countDocuments(filters),
    ]);

    res.json({
      items,
      page: pageNum,
      limit: limitNum,
      total,
      totalPages: Math.ceil(total / limitNum),
    });
  } catch (e) {
    next(e);
  }
});

productsRouter.get("/:id", optionalAuth, async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id).lean();
    if (!product) throw notFound("Product not found");

    if (req.user) {
      const category = product.category;
      const department = product.department;
      const subcategory = product.subcategory;
      const occasion = Array.isArray(product.occasions) && product.occasions.length ? product.occasions[0] : undefined;
      await User.updateOne(
        { _id: req.user._id },
        {
          $push: {
            browsingHistory: {
              $each: [{ productId: product._id, category, department, subcategory, occasion, viewedAt: new Date() }],
              $slice: -200,
            },
          },
        }
      );
    }

    res.json({ product });
  } catch (e) {
    next(e);
  }
});

productsRouter.post("/", requireAuth, requireAdmin, async (req, res, next) => {
  try {
    const { name, description, price, category, rating, images, stock } = req.body || {};
    if (!name || price === undefined || !category) throw badRequest("name, price, category are required");
    const product = await Product.create({
      name: String(name).trim(),
      description: description ? String(description) : "",
      price: Number(price),
      category: String(category).trim(),
      rating: rating === undefined ? 0 : Number(rating),
      images: Array.isArray(images) ? images.map(String) : [],
      stock: stock === undefined ? 0 : Number(stock),
    });
    res.status(201).json({ product });
  } catch (e) {
    next(e);
  }
});

productsRouter.delete("/:id", requireAuth, requireAdmin, async (req, res, next) => {
  try {
    const deleted = await Product.findByIdAndDelete(req.params.id).lean();
    if (!deleted) throw notFound("Product not found");
    res.json({ ok: true });
  } catch (e) {
    next(e);
  }
});

