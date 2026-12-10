const { GoogleGenAI } = require("@google/genai");
const { extractJson } = require("../utils/helpers");

const generateFinancialInsights = async (analytics) => {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error("GEMINI_API_KEY is not configured");
  }

  const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
  });

  const prompt = `
You are an expert financial advisor.

Analyze the following financial data and respond ONLY with valid JSON.

Financial Data:
${JSON.stringify(analytics, null, 2)}

Return JSON exactly like this:

{
  "summary": "",
  "strengths": [],
  "warnings": [],
  "recommendations": []
}

Rules:
- Return JSON only.
- No markdown.
- No explanation.
`;

  const response = await ai.models.generateContent({
    model: process.env.GEMINI_MODEL || "gemini-2.0-flash",
    contents: prompt,
  });

  return extractJson(response.text);
};

module.exports = {
  generateFinancialInsights,
};
