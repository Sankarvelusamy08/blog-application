const jwt = require("jsonwebtoken");
const mongoose = require("mongoose");
const { JWT_SECRET } = require("../config/config");
const User = require("../models/User");

function extractBearerToken(req) {
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith("Bearer ")) {
    return authHeader.split(" ")[1];
  }
  return null;
}

// Verify JWT token and attach user from MongoDB to req.user (Required auth)
async function protect(req, res, next) {
  const token = extractBearerToken(req);

  if (!token) {
    return res.status(401).json({
      success: false,
      message: "Access denied. Authentication token required."
    });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);

    if (!decoded.id || !mongoose.Types.ObjectId.isValid(decoded.id)) {
      return res.status(401).json({
        success: false,
        message: "Invalid authentication token payload."
      });
    }

    const user = await User.findById(decoded.id);

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "The user belonging to this token no longer exists."
      });
    }

    req.user = user.toJSON();
    next();
  } catch (err) {
    return res.status(401).json({
      success: false,
      message: "Invalid or expired authentication token.",
      error: err.message
    });
  }
}

// Optional Auth (Attaches req.user from MongoDB if token is valid, otherwise continues)
async function optionalAuth(req, res, next) {
  const token = extractBearerToken(req);

  if (token) {
    try {
      const decoded = jwt.verify(token, JWT_SECRET);
      if (decoded.id && mongoose.Types.ObjectId.isValid(decoded.id)) {
        const user = await User.findById(decoded.id);
        if (user) {
          req.user = user.toJSON();
        }
      }
    } catch (_err) {
      // Ignored for optional auth
    }
  }

  next();
}

module.exports = {
  protect,
  optionalAuth
};
