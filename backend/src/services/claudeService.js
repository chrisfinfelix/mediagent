const Anthropic = require("@anthropic-ai/sdk");
const { MEDICAL_SYSTEM_PROMPT } = require("../prompts/medicalSystemPrompt");
const { searchAmazonTool } = require("../tools/searchAmazon");
const { getMedicineInfoTool } = require("../tools/getMedicineInfo");
const { addToCartTool } = require("../tools/addToCart");

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

// ── All tools the agent can call ────────────────────────────
const AGENT_TOOLS = [searchAmazonTool, getMedicineInfoTool, addToCartTool];

// ── Single turn: get AI response for user symptoms ──────────
async function getMedicalResponse(userMessage, sessionHistory = []) {
  const messages = [
    ...sessionHistory,
    { role: "user", content: userMessage },
  ];

  const response = await client.messages.create({
    model: "claude-sonnet-4-20250514",
    max_tokens: 2048,
    system: MEDICAL_SYSTEM_PROMPT,
    tools: AGENT_TOOLS,
    messages,
  });

  // Handle tool use if the agent wants to call a tool
  if (response.stop_reason === "tool_use") {
    return handleToolUse(response, messages);
  }

  // Parse JSON response from the model
  const text = response.content.find((b) => b.type === "text")?.text || "{}";
  return JSON.parse(text);
}

// ── Handle tool calls from the agent ────────────────────────
async function handleToolUse(response, messages) {
  const toolResults = [];

  for (const block of response.content) {
    if (block.type !== "tool_use") continue;

    let result;
    if (block.name === "search_amazon_medicine") {
      const { searchAmazon } = require("../tools/searchAmazon");
      result = await searchAmazon(block.input);
    } else if (block.name === "get_medicine_details") {
      const { getMedicineDetails } = require("../tools/getMedicineInfo");
      result = await getMedicineDetails(block.input);
    } else if (block.name === "add_to_cart") {
      const { addToCart } = require("../tools/addToCart");
      result = await addToCart(block.input);
    }

    toolResults.push({
      type: "tool_result",
      tool_use_id: block.id,
      content: JSON.stringify(result),
    });
  }

  // Send tool results back to the model
  const followUp = await client.messages.create({
    model: "claude-sonnet-4-20250514",
    max_tokens: 2048,
    system: MEDICAL_SYSTEM_PROMPT,
    tools: AGENT_TOOLS,
    messages: [
      ...messages,
      { role: "assistant", content: response.content },
      { role: "user", content: toolResults },
    ],
  });

  const text = followUp.content.find((b) => b.type === "text")?.text || "{}";
  return JSON.parse(text);
}

// ── Streaming version for real-time UI responses ─────────────
async function streamMedicalResponse(userMessage, res) {
  res.setHeader("Content-Type", "text/event-stream");
  res.setHeader("Cache-Control", "no-cache");
  res.setHeader("Connection", "keep-alive");

  const stream = client.messages.stream({
    model: "claude-sonnet-4-20250514",
    max_tokens: 2048,
    system: MEDICAL_SYSTEM_PROMPT,
    messages: [{ role: "user", content: userMessage }],
  });

  for await (const chunk of stream) {
    res.write(`data: ${JSON.stringify(chunk)}\n\n`);
  }

  res.write("data: [DONE]\n\n");
  res.end();
}

module.exports = { getMedicalResponse, streamMedicalResponse };
