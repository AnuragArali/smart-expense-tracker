const dotenv = require("dotenv");
dotenv.config();

const express = require("express");
const cors = require("cors");
const path = require("path");

const connectDB = require("./config/db");

// ==========================================
// Routes
// ==========================================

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

// ==========================================
// App
// ==========================================

const app = express();

// ==========================================
// CORS
// ==========================================

const corsOptions = {
  origin: [
    "http://localhost:5173",
    "https://smart-expense-tracker-jr9p.onrender.com",
  ],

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

// Enable CORS
app.use(cors(corsOptions));

// Explicitly handle preflight requests
app.options(/.*/, cors(corsOptions));

// ==========================================
// Body Parser Middleware
// ==========================================

app.use(express.json());

app.use(
  express.urlencoded({
    extended: true,
  })
);

// ==========================================
// Connect Database
// ==========================================

connectDB();

// ==========================================
// Serve Uploaded Images
// ==========================================

app.use(
  "/uploads",
  express.static(path.join(__dirname, "uploads"))
);

// ==========================================
// Routes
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
// Home Route
// ==========================================

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Expense Tracker API is running...",
  });
});

// ==========================================
// Error Handler
// ==========================================

app.use((err, req, res, next) => {
  console.error("Server Error:", err);

  res.status(500).json({
    success: false,
    message: "Internal server error",
  });
});

// ==========================================
// Start Server
// ==========================================

const PORT = process.env.PORT || 5000;

app.listen(PORT, "0.0.0.0", () => {
  console.log("=================================");
  console.log("🚀 Expense Tracker API Started");
  console.log(`🚀 Server running on port ${PORT}`);
  console.log("=================================");
});