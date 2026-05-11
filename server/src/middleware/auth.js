import jwt from "jsonwebtoken";
import { env } from "../config/env.js";
import { unauthorized, forbidden } from "../utils/httpErrors.js";
import { User } from "../models/User.js";

export async function requireAuth(req, res, next) {
  try {
    const header = req.headers.authorization || "";
    const [type, token] = header.split(" ");
    if (type !== "Bearer" || !token) {
      throw unauthorized("Missing or invalid Authorization header");
    }

    const decoded = jwt.verify(token, env.jwtSecret);
    const user = await User.findById(decoded.sub).select("_id name email role age preferences").lean();
    if (!user) throw unauthorized("User not found");

    req.user = user;
    next();
  } catch (e) {
    next(unauthorized("Invalid or expired token"));
  }
}

export function requireAdmin(req, res, next) {
  if (!req.user) return next(unauthorized());
  if (req.user.role !== "admin") return next(forbidden("Admin access required"));
  next();
}

