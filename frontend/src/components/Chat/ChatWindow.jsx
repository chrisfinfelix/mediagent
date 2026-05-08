import { useState } from "react";
import { Send } from "lucide-react";
import { useChat } from "../../hooks/useChat";
import MessageBubble from "./MessageBubble";
import TypingIndicator from "./TypingIndicator";

// ── Main chat window ─────────────────────────────────────────
export default function ChatWindow({ onResult }) {
  const [input, setInput] = useState("");
  const { messages, isLoading, error, sendMessage } = useChat();

  async function handleSend() {
    if (!input.trim() || isLoading) return;
    const text = input;
    setInput("");
    const result = await sendMessage(text);
    if (result) onResult?.(result);
  }

  function handleKeyDown(e) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  }

  return (
    <div className="flex flex-col h-full">
      {/* Messages */}
      <div className="flex-1 overflow-y-auto space-y-4 p-4">
        {messages.length === 0 && (
          <p className="text-center text-gray-400 mt-12">
            Describe your symptoms and MediAgent will recommend medicines.
          </p>
        )}
        {messages.map((msg, i) => (
          <MessageBubble key={i} role={msg.role} content={msg.content} />
        ))}
        {isLoading && <TypingIndicator />}
        {error && <p className="text-red-500 text-sm text-center">{error}</p>}
      </div>

      {/* Input */}
      <div className="border-t p-4 flex gap-2">
        <textarea
          className="flex-1 border rounded-lg px-3 py-2 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
          rows={2}
          placeholder="Describe your symptoms (e.g. headache and mild fever)..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <button
          onClick={handleSend}
          disabled={isLoading || !input.trim()}
          className="bg-blue-600 text-white px-4 rounded-lg hover:bg-blue-700 disabled:opacity-50 transition"
        >
          <Send size={18} />
        </button>
      </div>

      {/* Disclaimer */}
      <p className="text-xs text-gray-400 text-center pb-2 px-4">
        Not a substitute for professional medical advice. Always consult a doctor.
      </p>
    </div>
  );
}
