const { GoogleGenAI } = require("@google/genai");

const analyzeReceipt = async (receiptText) => {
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

Use Indian date format if possible.

Return JSON only.
`;

  const response =
    await ai.models.generateContent({
      model: process.env.GEMINI_MODEL,
      contents: prompt,
    });

  const cleaned = response.text
    .replace(/```json/g, "")
    .replace(/```/g, "")
    .trim();

  return JSON.parse(cleaned);
};

module.exports = {
  analyzeReceipt,
};