import { useState } from "react";
import { chat } from "../services/api";
import useStore from "../store";

// ── Custom hook — manages the chat session ───────────────────
export function useChat() {
  const { messages, addMessage, isLoading, setLoading, setResult } = useStore();
  const [error, setError] = useState(null);

  async function sendMessage(text) {
    setError(null);
    addMessage({ role: "user", content: text });
    setLoading(true);

    try {
      const result = await chat(text, messages);
      addMessage({ role: "assistant", content: result.explanation });
      setResult(result);
      return result;
    } catch (err) {
      setError("Something went wrong. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  return { messages, isLoading, error, sendMessage };
}
