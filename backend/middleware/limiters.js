
import rateLimit from "express-rate-limit";
// ✅ Rate Limiter for public route
const publicLimiter = rateLimit({
  windowMs: 5 * 60 * 1000, // 5 minutes
  max: 100, // limit each IP to 100 requests
  message: "Too many requests from this IP, try again later",
});

export default publicLimiter;