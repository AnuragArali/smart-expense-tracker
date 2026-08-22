const { GoogleGenAI } = require("@google/genai");

const generateFinancialInsights = async (analytics) => {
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
  model: process.env.GEMINI_MODEL,
  contents: prompt,
});
  const text = response.text.trim();

  // Remove markdown fences if Gemini adds them
  const cleaned = text
    .replace(/```json/g, "")
    .replace(/```/g, "")
    .trim();

  return JSON.parse(cleaned);
};

module.exports = {
  generateFinancialInsights,
};