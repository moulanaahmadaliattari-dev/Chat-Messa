const { GoogleGenAI } = require('@google/genai');

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY || 'AQ.Ab8RN6IPCvQpM4IDdmKc2wpAdivTILQEAhsI33CU7oIp2Ecq1g',
});

module.exports = async (req, res) => {
  try {
    const { prompt } = req.body;
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    res.status(200).json({ reply: response.text });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
