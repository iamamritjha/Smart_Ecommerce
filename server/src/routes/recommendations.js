import express from "express";
import { requireAuth } from "../middleware/auth.js";
import { User } from "../models/User.js";
import { Order } from "../models/Order.js";
import { Product } from "../models/Product.js";
import { deriveInterestCategories, expandCrossSell } from "../utils/recommendations.js";

export const recommendationsRouter = express.Router();

recommendationsRouter.use(requireAuth);

recommendationsRouter.get("/", async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id).select("preferences browsingHistory age").lean();

    const browsingCategories = (user?.browsingHistory || []).map((x) => x.category).filter(Boolean);
    const browsingDepartments = (user?.browsingHistory || []).map((x) => x.department).filter(Boolean);
    const browsingSubcategories = (user?.browsingHistory || []).map((x) => x.subcategory).filter(Boolean);
    const browsingOccasions = (user?.browsingHistory || []).map((x) => x.occasion).filter(Boolean);
    const preferencesCategories = user?.preferences?.categories || [];

    const baseCats = deriveInterestCategories({ preferencesCategories, browsingCategories });
    const expandedCats = expandCrossSell(baseCats).slice(0, 6);

    const top = (arr) => {
      const m = new Map();
      for (const v of arr.slice(-40)) m.set(v, (m.get(v) || 0) + 1);
      let best = "";
      let bestScore = 0;
      for (const [k, s] of m.entries()) {
        if (s > bestScore) {
          best = k;
          bestScore = s;
        }
      }
      return best;
    };

    const recentOrders = await Order.find({ user: req.user._id })
      .sort({ createdAt: -1 })
      .limit(5)
      .select("products createdAt")
      .populate({ path: "products.product", select: "department subcategory occasions category" })
      .lean();

    const orderedDepartments = [];
    for (const o of recentOrders) {
      for (const p of o.products || []) {
        const dept = p?.product?.department;
        if (dept) orderedDepartments.push(dept);
      }
    }

    const preferredDepartment = top(orderedDepartments) || top(browsingDepartments);
    const preferredSubcategory = top(browsingSubcategories);
    const preferredOccasion = top(browsingOccasions);

    const purchasedProductIds = new Set();
    for (const o of recentOrders) {
      for (const p of o.products || []) {
        const id = p?.product?._id || p?.product;
        if (id) purchasedProductIds.add(String(id));
      }
    }

    const departmentGuard =
      preferredDepartment === "men"
        ? { department: { $in: ["men", "unisex"] } }
        : preferredDepartment === "women"
          ? { department: { $in: ["women", "unisex"] } }
          : preferredDepartment === "unisex"
            ? { department: "unisex" }
            : {};

    const filters = {};
    if (expandedCats.length) filters.category = { $in: expandedCats };
    Object.assign(filters, departmentGuard);
    if (preferredSubcategory) filters.subcategory = preferredSubcategory;
    if (preferredOccasion) filters.occasions = preferredOccasion;
    const candidates = await Product.find(filters).sort({ rating: -1, createdAt: -1 }).limit(30).lean();

    const items = candidates.filter((p) => !purchasedProductIds.has(String(p._id))).slice(0, 10);
    if (items.length >= 6)
      return res.json({
        items,
        basis: { categories: expandedCats, department: preferredDepartment, subcategory: preferredSubcategory, occasion: preferredOccasion },
      });

    const fallback = await Product.find(departmentGuard).sort({ rating: -1, createdAt: -1 }).limit(10).lean();
    const merged = [...items, ...fallback.filter((p) => !items.some((x) => String(x._id) === String(p._id)))].slice(0, 10);

    res.json({
      items: merged,
      basis: { categories: expandedCats, department: preferredDepartment, subcategory: preferredSubcategory, occasion: preferredOccasion },
    });
  } catch (e) {
    next(e);
  }
});

