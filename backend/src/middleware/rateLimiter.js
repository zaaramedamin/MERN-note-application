import ratelimit from "../config/upstash.js";

const rateLimiter = async (req, res, next) => {
  try {
    const { success } = await ratelimit.limit("test");
    console.log("Rate limit check for IP:", req.ip);
    if (!success)
      return res.status(429).json({
        message: "Too many requestes, please try again later",
      });
    next();
  } catch (error) {
    console.error("Rate limit error:", error);
    next(error);
  }
};

export default rateLimiter;
