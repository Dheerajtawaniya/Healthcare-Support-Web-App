export const analyzeHealthRequest = async (description) => {
  const prompt = `
You are a healthcare NGO assistant.
Reply ONLY in JSON:

{
  "category": "Blood Support / Medical Aid / General Query",
  "summary": "Short summary",
  "priority": "High / Medium / Low"
}

Patient message: "${description}"
`;

  try {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${import.meta.env.VITE_GEMINI_API_KEY}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
        }),
      }
    );

    const data = await res.json();

    const text = data.candidates[0].content.parts[0].text;

    const jsonMatch = text.match(/\{[\s\S]*\}/);
    return JSON.parse(jsonMatch[0]);

  } catch (err) {
    console.error("AI ERROR:", err);
    throw new Error("AI unavailable");
  }
};
