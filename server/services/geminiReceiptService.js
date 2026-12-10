const { GoogleGenAI } = require("@google/genai");
const { extractJson } = require("../utils/helpers");

const analyzeReceipt = async (receiptText) => {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error("GEMINI_API_KEY is not configured");
  }

  const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
  });

  const prompt = `
You are extracting data from an expense receipt.

Receipt Text:

${receiptText}

Return ONLY JSON.

Format:

{
  "title":"",
  "amount":0,
  "category":"",
  "date":"",
  "note":""
}

Category must be one of:

Food
Travel
Shopping
Entertainment
Education
Health
Bills
Other

Date must be in YYYY-MM-DD format if found, otherwise empty string "".

Return JSON only.
`;

  const response = await ai.models.generateContent({
    model: process.env.GEMINI_MODEL || "gemini-2.0-flash",
    contents: prompt,
  });

  return extractJson(response.text);
};

module.exports = {
  analyzeReceipt,
};
