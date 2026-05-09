const { MEDICAL_SYSTEM_PROMPT } = require("../prompts/medicalSystemPrompt");

const GROQ_URL = "https://api.groq.com/openai/v1/chat/completions";

async function getMedicalResponse(userMessage) {
  const response = await fetch(GROQ_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${process.env.GROQ_API_KEY}`,
    },
    body: JSON.stringify({
      model: "llama-3.3-70b-versatile",
      messages: [
        { role: "system", content: MEDICAL_SYSTEM_PROMPT },
        { role: "user", content: userMessage },
      ],
      temperature: 0.4,
      max_tokens: 1024,
    }),
  });

  const data = await response.json();
  console.log("Groq response:", JSON.stringify(data, null, 2));

 const rawText = data.choices[0].message.content;

// Extract just the JSON object from the response
const jsonMatch = rawText.match(/\{[\s\S]*\}/);
if (!jsonMatch) throw new Error("No JSON found in response");

const clean = jsonMatch[0].trim();
return JSON.parse(clean);
}

module.exports = { getMedicalResponse };