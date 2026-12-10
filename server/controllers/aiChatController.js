const { GoogleGenAI } = require("@google/genai");
const Expense = require("../models/Expense");
const Income = require("../models/Income");
const Budget = require("../models/Budget");
const Chat = require("../models/Chat");
const { isValidObjectId } = require("../utils/helpers");

// AI Chat
const chatWithAI = async (req, res) => {
  try {
    const { question, chatId } = req.body;

    if (!question || question.trim() === "") {
      return res.status(400).json({
        message: "Question is required",
      });
    }

    if (!process.env.GEMINI_API_KEY) {
      return res.status(503).json({
        success: false,
        message: "GEMINI_API_KEY is not configured on the server.",
      });
    }

    let chat = null;

    if (chatId && isValidObjectId(chatId)) {
      chat = await Chat.findOne({
        _id: chatId,
        user: req.user._id,
      });
    }

    if (!chat) {
      chat = await Chat.create({
        user: req.user._id,
        title: question.trim().slice(0, 100),
        messages: [],
      });
    }

    const today = new Date();
    const month = today.getMonth() + 1;
    const year = today.getFullYear();

    const [expenses, income, budget] = await Promise.all([
      Expense.find({ user: req.user._id }).sort({ date: -1 }).limit(200).lean(),
      Income.find({ user: req.user._id }).sort({ date: -1 }).limit(100).lean(),
      Budget.findOne({ user: req.user._id, month, year }).lean(),
    ]);

    chat.messages.push({
      role: "user",
      content: question.trim(),
    });

    const history = chat.messages
      .slice(-20)
      .map((msg) => `${msg.role}: ${msg.content}`)
      .join("\n");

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

Current Month Budget (${month}/${year})
${JSON.stringify(budget, null, 2)}

Income
${JSON.stringify(income, null, 2)}

Expenses
${JSON.stringify(expenses, null, 2)}

Conversation History
${history}

Current Question
${question.trim()}
`;

    const ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
    });

    const response = await ai.models.generateContent({
      model: process.env.GEMINI_MODEL || "gemini-2.0-flash",
      contents: prompt,
    });

    const reply =
      response.text?.trim() || "Sorry, I couldn't generate a response.";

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

    if (error.status === 429) {
      return res.status(429).json({
        success: false,
        message:
          "Gemini API quota exceeded. Please check your Google AI Studio quota or try again later.",
      });
    }

    if (error.status === 404) {
      return res.status(500).json({
        success: false,
        message:
          "Configured Gemini model was not found. Check GEMINI_MODEL in your .env file.",
      });
    }

    res.status(500).json({
      success: false,
      message: error.message || "Unable to process your request.",
    });
  }
};

module.exports = {
  chatWithAI,
};
