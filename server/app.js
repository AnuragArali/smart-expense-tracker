
const dotenv = require("dotenv");
dotenv.config();

const express = require("express");
const cors = require("cors");
const path = require("path");
const mongoose = require("mongoose");
const multer = require("multer");

const connectDB = require("./config/db");

// Routes
const expenseRoutes = require("./routes/expenseRoutes");
const authRoutes = require("./routes/authRoutes");
const budgetRoutes = require("./routes/budgetRoutes");
const incomeRoutes = require("./routes/incomeRoutes");
const userRoutes = require("./routes/userRoutes");
const analyticsRoutes = require("./routes/analyticsRoutes");
const aiRoutes = require("./routes/aiRoutes");
const receiptRoutes = require("./routes/receiptRoutes");
const notificationRoutes = require("./routes/notificationRoutes");
const aiChatRoutes = require("./routes/aiChatRoutes");
const reportRoutes = require("./routes/reportRoutes");

const app = express();

// Trust reverse proxy headers (Render, Nginx, Docker, Jenkins)
app.set("trust proxy", 1);

// ==========================================
// CORS
// ==========================================

const defaultOrigins = [
  "http://localhost",
  "http://localhost:80",
  "http://localhost:3000",
  "http://localhost:4173",
  "http://localhost:5173",
  "http://localhost:5175",
  "https://smart-expense-tracker-jr9p.onrender.com",
];

const envOrigins = [
  process.env.CLIENT_URL,
  ...(process.env.CORS_ORIGINS
    ? process.env.CORS_ORIGINS.split(",")
    : []),
]
  .map((origin) => (origin ? origin.trim() : ""))
  .filter(Boolean);

const allowedOrigins = Array.from(
  new Set([...defaultOrigins, ...envOrigins])
);

const corsOptions = {
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin)) {
      return callback(null, true);
    }

    return callback(
      new Error(`Origin ${origin} not allowed by CORS`)
    );
  },

  credentials: true,

  methods: [
    "GET",
    "POST",
    "PUT",
    "PATCH",
    "DELETE",
    "OPTIONS",
  ],

  allowedHeaders: [
    "Content-Type",
    "Authorization",
  ],
};

app.use(cors(corsOptions));
app.options(/.*/, cors(corsOptions));

// ==========================================
// Security & Body Parser Middleware
// ==========================================

app.disable("x-powered-by");

app.use(express.json({ limit: "2mb" }));

app.use(
  express.urlencoded({
    extended: true,
    limit: "2mb",
  })
);

// ==========================================
// Static Uploads
// ==========================================

app.use(
  "/uploads",
  express.static(path.join(__dirname, "uploads"))
);

// ==========================================
// Health & Root Routes
// ==========================================

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Expense Tracker API is running...",
  });
});

app.get("/api/health", (req, res) => {
  const dbConnected = mongoose.connection.readyState === 1;

  res.status(200).json({
    success: true,
    status: "ok",
    database: dbConnected ? "connected" : "disconnected",
    uptime: Math.floor(process.uptime()),
  });
});

// ==========================================
// API Routes
// ==========================================

app.use("/api/auth", authRoutes);
app.use("/api/expenses", expenseRoutes);
app.use("/api/budget", budgetRoutes);
app.use("/api/income", incomeRoutes);
app.use("/api/users", userRoutes);
app.use("/api/analytics", analyticsRoutes);
app.use("/api/ai", aiRoutes);
app.use("/api/receipt", receiptRoutes);
app.use("/api/notifications", notificationRoutes);
app.use("/api/chat", aiChatRoutes);
app.use("/api/report", reportRoutes);

// ==========================================
// 404 Handler
// ==========================================

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route ${req.originalUrl} not found`,
  });
});

// ==========================================
// Error Handler
// ==========================================

app.use((err, req, res, next) => {
  if (err instanceof multer.MulterError) {
    return res.status(400).json({
      success: false,
      message: err.message,
    });
  }

  if (
    err.message &&
    err.message.includes("Only JPG, PNG and WEBP")
  ) {
    return res.status(400).json({
      success: false,
      message: err.message,
    });
  }

  if (
    err.message &&
    err.message.includes("not allowed by CORS")
  ) {
    return res.status(403).json({
      success: false,
      message: err.message,
    });
  }

  console.error("Server Error:", err);

  res.status(err.status || 500).json({
    success: false,
    message: err.message || "Internal server error",
  });
});

// ==========================================
// Start Server
// ==========================================

const PORT = process.env.PORT || 5000;

if (require.main === module) {
  connectDB()
    .then(() => {
      app.listen(PORT, "0.0.0.0", () => {
        console.log("=================================");
        console.log("Expense Tracker API Started");
        console.log(`Server running on port ${PORT}`);
        console.log("=================================");
      });
    })
    .catch((error) => {
      console.error("Failed to start server:", error);
      process.exit(1);
    });
}

module.exports = app;
