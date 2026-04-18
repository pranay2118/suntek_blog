import jwt from "jsonwebtoken";

export const verifyToken = (...allowedRoles) => {
  return async (req, res, next) => {
    try {
      // get token from cookies
      let token = req.cookies.token;

      if (!token) {
        return res
          .status(400)
          .json({ message: "Token not found. Please login." });
      }

      // verify token
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // check role
      if (!allowedRoles.includes(decoded.role)) {
        return res.status(403).json({ message: "Forbidden" });
      }

      // attach user info
      req.user = decoded;

      next();
    } catch (err) {
      if (err.name === "TokenExpiredError") {
        return res.status(401).json({ message: "Session expired" });
      }

      if (err.name === "JsonWebTokenError") {
        return res
          .status(401)
          .json({ message: "Invalid token. Please login." });
      }

      return res.status(500).json({ message: "Server error" });
    }
  };
};
