const jwt = require("jsonwebtoken");
const User = require("../models/User");
const Blog = require("../models/Blog");
const { JWT_SECRET, JWT_EXPIRES_IN } = require("../config/config");

// Helper to sign JWT token
function generateToken(user) {
  const userId = user.id || user._id?.toString();
  return jwt.sign(
    {
      id: userId,
      email: user.email,
      name: user.name,
      role: user.role
    },
    JWT_SECRET,
    { expiresIn: JWT_EXPIRES_IN }
  );
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/**
 * @route   POST /api/auth/register
 * @desc    Register a new user account in MongoDB (password hashed via bcrypt pre-save hook)
 * @access  Public
 */
exports.register = async (req, res, next) => {
  try {
    const { name, email, password, confirmPassword, bio, avatar, role } = req.body;

    // 1. Validation
    if (!name || !name.trim()) {
      return res.status(400).json({
        success: false,
        message: "Full name is required."
      });
    }

    if (!email || !isValidEmail(email.trim())) {
      return res.status(400).json({
        success: false,
        message: "A valid email address is required."
      });
    }

    if (!password || password.length < 6) {
      return res.status(400).json({
        success: false,
        message: "Password must be at least 6 characters long."
      });
    }

    if (confirmPassword !== undefined && password !== confirmPassword) {
      return res.status(400).json({
        success: false,
        message: "Passwords do not match."
      });
    }

    // 2. Check if user already exists in MongoDB
    const normalizedEmail = email.trim().toLowerCase();
    const existingUser = await User.findOne({ email: normalizedEmail });

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "An account with this email already exists."
      });
    }

    // 3. Create User (password hashed securely by Mongoose pre-save hook)
    const newUser = await User.create({
      name: name.trim(),
      email: normalizedEmail,
      password,
      avatar:
        avatar?.trim() ||
        "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80",
      role: role?.trim() || "Software Engineer",
      bio: bio?.trim() || "Writing technical deep-dives on BlogSpace."
    });

    // 4. Generate signed JWT
    const sanitizedUser = newUser.toJSON();
    const token = generateToken(sanitizedUser);

    return res.status(201).json({
      success: true,
      message: "Author account registered successfully!",
      token,
      user: sanitizedUser
    });
  } catch (err) {
    next(err);
  }
};

/**
 * @route   POST /api/auth/login
 * @desc    Authenticate user against MongoDB & return JWT token
 * @access  Public
 */
exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Please provide both email and password."
      });
    }

    // Explicitly include password field (select: false by default)
    const normalizedEmail = email.trim().toLowerCase();
    const user = await User.findOne({ email: normalizedEmail }).select("+password");

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password."
      });
    }

    const isMatch = await user.comparePassword(password);

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password."
      });
    }

    const sanitizedUser = user.toJSON();
    const token = generateToken(sanitizedUser);

    return res.status(200).json({
      success: true,
      message: `Welcome back, ${sanitizedUser.name}!`,
      token,
      user: sanitizedUser
    });
  } catch (err) {
    next(err);
  }
};

/**
 * @route   GET /api/auth/me
 * @desc    Get currently logged-in user profile from MongoDB
 * @access  Private
 */
exports.getMe = async (req, res, next) => {
  try {
    return res.status(200).json({
      success: true,
      user: req.user
    });
  } catch (err) {
    next(err);
  }
};

/**
 * @route   PUT /api/auth/me
 * @desc    Update logged-in user profile in MongoDB & sync author attribution
 * @access  Private
 */
exports.updateMe = async (req, res, next) => {
  try {
    const { name, role, bio, avatar } = req.body;

    if (name !== undefined && (!name.trim() || name.trim().length < 2)) {
      return res.status(400).json({
        success: false,
        message: "Name must be at least 2 characters long."
      });
    }

    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User account not found."
      });
    }

    if (name !== undefined) user.name = name.trim();
    if (role !== undefined) user.role = role.trim() || user.role;
    if (bio !== undefined) user.bio = bio.trim();
    if (avatar !== undefined && avatar.trim()) user.avatar = avatar.trim();

    await user.save();
    const updatedUser = user.toJSON();

    // Keep author metadata synchronized across the user's blog posts
    await Blog.updateMany(
      { "author.userId": user._id },
      {
        $set: {
          "author.name": updatedUser.name,
          "author.role": updatedUser.role,
          "author.avatar": updatedUser.avatar
        }
      }
    );

    return res.status(200).json({
      success: true,
      message: "Profile updated successfully.",
      user: updatedUser
    });
  } catch (err) {
    next(err);
  }
};

/**
 * @route   POST /api/auth/logout
 * @desc    Confirm user logout for stateless JWT session
 * @access  Private
 */
exports.logout = async (_req, res, next) => {
  try {
    return res.status(200).json({
      success: true,
      message: "Logged out successfully."
    });
  } catch (err) {
    next(err);
  }
};
