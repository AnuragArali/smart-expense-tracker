const {
  analyzeReceipt,
} = require("../services/geminiReceiptService");

const scanReceipt = async (req, res) => {
  try {
    const { text } = req.body;

    if (!text) {
      return res.status(400).json({
        message: "Receipt text is required",
      });
    }

    const result = await analyzeReceipt(text);

    res.json(result);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  scanReceipt,
};