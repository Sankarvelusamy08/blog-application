const express = require("express");
const cors = require("cors");
const path = require("path");
const config = require("./config/config");
const { connectDatabase, getDatabaseStatus } = require("./config/database");
const { seedDatabase } = require("./storage/seed");
const authRoutes = require("./routes/authRoutes");
const blogRoutes = require("./routes/blogRoutes");
const blogController = require("./controllers/blogController");
const { protect } = require("./middleware/authMiddleware");
const { notFoundHandler, errorHandler } = require("./middleware/errorHandler");

const app = express();

// ==========================================
// 1. Core & Security Middleware
// ==========================================
app.disable("x-powered-by");

app.use((_req, res, next) => {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("X-Frame-Options", "SAMEORIGIN");
  res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
  next();
});

// Enable Cross-Origin Resource Sharing (CORS)
app.use(
  cors({
    origin: "*",
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
  })
);

// Body Parsing Middleware
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));

// Request Logger Middleware
app.use((req, res, next) => {
  const start = Date.now();
  res.on("finish", () => {
    const duration = Date.now() - start;
    console.log(
      `[${new Date().toISOString()}] ${req.method} ${req.originalUrl} ${res.statusCode} - ${duration}ms`
    );
  });
  next();
});

// ==========================================
// 2. Static Frontend Serving
// ==========================================
const publicDirectory = path.join(__dirname, "..", "frontend");
app.use(express.static(publicDirectory));

// ==========================================
// 3. API Routes & Database Readiness
// ==========================================
app.get("/api", (_req, res) => {
  res.status(200).json({
    success: true,
    name: "⚡ BlogSpace REST API",
    version: "2.0.0",
    status: "online",
    database: getDatabaseStatus(),
    endpoints: {
      auth: {
        register: "POST /api/auth/register",
        login: "POST /api/auth/login",
        me: "GET /api/auth/me"
      },
      blogs: {
        list: "GET /api/blogs (queries: ?category=&search=&author=&featured=)",
        getOne: "GET /api/blogs/:id",
        create: "POST /api/blogs (JWT Required)",
        update: "PUT /api/blogs/:id (JWT Required)",
        like: "POST /api/blogs/:id/like",
        comment: "POST /api/blogs/:id/comments",
        delete: "DELETE /api/blogs/:id (JWT Required)"
      },
      system: {
        health: "GET /api/health"
      }
    }
  });
});

app.get("/api/health", (_req, res) => {
  const dbStatus = getDatabaseStatus();
  res.status(dbStatus.connected ? 200 : 503).json({
    status: dbStatus.connected ? "healthy" : "degraded",
    uptime: `${Math.floor(process.uptime())}s`,
    timestamp: new Date().toISOString(),
    database: dbStatus
  });
});

// Ensure MongoDB connection is initialized before resource routes
async function ensureDatabaseReady(_req, _res, next) {
  try {
    if (!getDatabaseStatus().connected) {
      await connectDatabase();
      await seedDatabase();
    }
    next();
  } catch (err) {
    next(err);
  }
}

app.use("/api/auth", ensureDatabaseReady, authRoutes);
app.use("/api/blogs", ensureDatabaseReady, blogRoutes);
app.get("/api/dashboard", ensureDatabaseReady, protect, blogController.getMyBlogs);

// ==========================================
// 4. Fallback Handling
// ==========================================
app.use("/api", notFoundHandler);
app.use(errorHandler);

// ==========================================
// 5. Server Initialization & Listener
// ==========================================
async function startServer(port = config.PORT) {
  await connectDatabase();
  await seedDatabase();

  return new Promise((resolve) => {
    const server = app.listen(port, () => {
      const dbStatus = getDatabaseStatus();
      console.log("\n========================================================");
      console.log(`🚀 BlogSpace Backend Server is running on port ${port}!`);
      console.log(`🗄️  Database Mode:        ${dbStatus.mode} (${dbStatus.database})`);
      console.log(`🌐 Local Application URL: http://localhost:${port}`);
      console.log(`📡 REST API Base URL:    http://localhost:${port}/api`);
      console.log(`🔐 Auth Endpoints:       http://localhost:${port}/api/auth`);
      console.log(`✍️  Blog Endpoints:       http://localhost:${port}/api/blogs`);
      console.log("========================================================\n");
      resolve(server);
    });
  });
}

if (require.main === module || process.env.RUN_SERVER === "true") {
  startServer().catch((err) => {
    console.error("❌ Failed to start BlogSpace server:", err.message);
    process.exit(1);
  });
}

app.startServer = startServer;
module.exports = app;
