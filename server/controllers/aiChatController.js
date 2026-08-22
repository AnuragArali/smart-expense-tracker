const Expense = require("../models/Expense");
const Income = require("../models/Income");
const Budget = require("../models/Budget");
const Chat = require("../models/Chat");

const {
  GoogleGenerativeAI,
} = require("@google/generative-ai");

// =======================================
// Gemini Setup
// =======================================

const genAI = new GoogleGenerativeAI(
  process.env.GEMINI_API_KEY
);

const MODEL_NAME =
  process.env.GEMINI_MODEL || "gemini-2.0-flash";

console.log("=================================");
console.log(
  "API Key Loaded:",
  !!process.env.GEMINI_API_KEY
);
console.log("Using Gemini Model:", MODEL_NAME);
console.log("=================================");

const model = genAI.getGenerativeModel({
  model: MODEL_NAME,
});

// =======================================
// AI Chat
// =======================================

const chatWithAI = async (req, res) => {
  try {
    const {
      question,
      chatId,
    } = req.body;

    if (!question || question.trim() === "") {
      return res.status(400).json({
        message: "Question is required",
      });
    }

    let chat = null;

    if (chatId) {
      chat = await Chat.findById(chatId);
    }

    if (!chat) {
      chat = await Chat.create({
        user: req.user._id,
        title: question,
        messages: [],
      });
    }

    // ==========================
    // Load User Financial Data
    // ==========================

    const expenses = await Expense.find({
      user: req.user._id,
    }).lean();

    const income = await Income.find({
      user: req.user._id,
    }).lean();

    const budget = await Budget.findOne({
      user: req.user._id,
    }).lean();

    // ==========================
    // Save User Message
    // ==========================

    chat.messages.push({
      role: "user",
      content: question,
    });

    // ==========================
    // Conversation History
    // ==========================

    const history = chat.messages
      .map(
        (msg) =>
          `${msg.role}: ${msg.content}`
      )
      .join("\n");

    // ==========================
    // AI Prompt
    // ==========================

    const prompt = `
You are ExpenseAI, an intelligent personal finance assistant.

Only answer using the user's financial data below.

If the information isn't available, politely say so.

Always:
- Use ₹ for currency
- Keep answers concise
- Use bullet points when appropriate
- Give practical financial advice

==============================

Budget
${JSON.stringify(budget, null, 2)}

Income
${JSON.stringify(income, null, 2)}

Expenses
${JSON.stringify(expenses, null, 2)}

Conversation History
${history}

Current Question
${question}
`;

    // ==========================
    // Generate AI Response
    // ==========================

    const result = await model.generateContent(
      prompt
    );
        const response = result.response;

    const reply =
      response.text() ||
      "Sorry, I couldn't generate a response.";

    // ==========================
    // Save AI Response
    // ==========================

    chat.messages.push({
      role: "assistant",
      content: reply,
    });

    await chat.save();

    res.status(200).json({
      success: true,
      reply,
      chatId: chat._id,
      messages: chat.messages,
    });

  } catch (error) {
    console.error("AI CHAT ERROR:", error);

    // Handle Gemini quota errors
    if (error.status === 429) {
      return res.status(429).json({
        success: false,
        message:
          "Gemini API quota exceeded. Please check your Google AI Studio quota or try again later.",
      });
    }

    // Handle invalid model
    if (error.status === 404) {
      return res.status(500).json({
        success: false,
        message:
          "Configured Gemini model was not found. Check GEMINI_MODEL in your .env file.",
      });
    }

    // Generic error
    res.status(500).json({
      success: false,
      message:
        error.message ||
        "Unable to process your request.",
    });
  }
};

// =======================================
// Exports
// =======================================

module.exports = {
  chatWithAI,
};