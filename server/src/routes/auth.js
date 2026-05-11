import express from "express";
import bcrypt from "bcrypt";
import { User } from "../models/User.js";
import { badRequest, unauthorized } from "../utils/httpErrors.js";
import { signAccessToken } from "../utils/jwt.js";
import { requireAuth } from "../middleware/auth.js";

export const authRouter = express.Router();

authRouter.post("/signup", async (req, res, next) => {
  try {
    const { name, email, password, age, preferences } = req.body || {};
    if (!name || !email || !password) throw badRequest("name, email, password are required");
    if (String(password).length < 8) throw badRequest("Password must be at least 8 characters");

    const existing = await User.findOne({ email: String(email).toLowerCase().trim() }).select("_id").lean();
    if (existing) throw badRequest("Email already in use");

    const passwordHash = await bcrypt.hash(String(password), 12);
    const user = await User.create({
      name: String(name).trim(),
      email: String(email).toLowerCase().trim(),
      passwordHash,
      age: age === undefined ? undefined : Number(age),
      preferences: preferences || undefined,
    });

    const token = signAccessToken(user);
    res.status(201).json({
      token,
      user: { id: String(user._id), name: user.name, email: user.email, role: user.role, age: user.age, preferences: user.preferences },
    });
  } catch (e) {
    next(e);
  }
});

authRouter.post("/login", async (req, res, next) => {
  try {
    const { email, password } = req.body || {};
    if (!email || !password) throw badRequest("email and password are required");

    const user = await User.findOne({ email: String(email).toLowerCase().trim() });
    if (!user) throw unauthorized("Invalid credentials");

    const ok = await bcrypt.compare(String(password), user.passwordHash);
    if (!ok) throw unauthorized("Invalid credentials");

    const token = signAccessToken(user);
    res.json({
      token,
      user: { id: String(user._id), name: user.name, email: user.email, role: user.role, age: user.age, preferences: user.preferences },
    });
  } catch (e) {
    next(e);
  }
});

authRouter.get("/me", requireAuth, async (req, res) => {
  res.json({ user: req.user });
});

