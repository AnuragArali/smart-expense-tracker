const dotenv = require("dotenv");
dotenv.config();

const express = require("express");
const cors = require("cors");
const path = require("path");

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

// Debug (Remove Later)
console.log("Gemini Key Loaded:", !!process.env.GEMINI_API_KEY);
console.log(
  "Gemini Key Prefix:",
  process.env.GEMINI_API_KEY?.substring(0, 10)
);

// Connect Database
connectDB();

const app = express();

// ==========================================
// Middleware
// ==========================================

app.use(cors());

app.use(express.json());

app.use(express.urlencoded({ extended: true }));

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
app.use(
  "/api/report",
  reportRoutes
);

// ==========================================
// Home Route
// ==========================================

app.get("/", (req, res) => {
  res.send("Expense Tracker API is running...");
});

// ==========================================
// Start Server
// ==========================================

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});