import { HttpError } from "../utils/httpErrors.js";

export function notFoundHandler(req, res) {
  res.status(404).json({ error: { message: "Route not found" } });
}

export function errorHandler(err, req, res, next) {
  const isHttp = err instanceof HttpError;
  const status = isHttp ? err.status : 500;

  const payload = {
    error: {
      message: isHttp ? err.message : "Internal server error",
      ...(isHttp && err.details ? { details: err.details } : {}),
    },
  };

  if (process.env.NODE_ENV !== "production" && !isHttp) {
    payload.error.stack = err.stack;
  }

  res.status(status).json(payload);
}

