import { useState, useRef, useEffect } from "react";
import { ArrowUp } from "lucide-react";
import { useChat } from "../../hooks/useChat";
import MessageBubble from "./MessageBubble";
import TypingIndicator from "./TypingIndicator";

// ── Chat window ───────────────────────────────────────────────
export default function ChatWindow({ onResult }) {
  const [input, setInput] = useState("");
  const { messages, isLoading, error, sendMessage } = useChat();
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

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
      <div className="flex-1 overflow-y-auto px-5 py-6 space-y-4">
        {messages.length === 0 && (
          <div className="flex flex-col items-center justify-center h-full gap-4 pb-8">
            <div
              className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl"
              style={{ background: "var(--sage-light)", border: "1px solid var(--border)" }}
            >
              ✦
            </div>
            <div className="text-center">
              <p className="font-serif italic text-xl mb-1" style={{ color: "var(--charcoal)" }}>
                How are you feeling today?
              </p>
              <p className="text-sm" style={{ color: "var(--muted)" }}>
                Describe your symptoms and I'll recommend medicines.
              </p>
            </div>

            {/* Suggestion chips */}
            <div className="flex flex-wrap gap-2 justify-center mt-2">
              {["Headache & fever", "Sore throat", "Stomach ache", "Back pain"].map((s) => (
                <button
                  key={s}
                  onClick={() => setInput(s)}
                  className="px-3 py-1.5 rounded-full text-xs font-medium transition-all"
                  style={{
                    background: "white",
                    border: "1px solid var(--border)",
                    color: "var(--charcoal)",
                  }}
                  onMouseOver={(e) => (e.currentTarget.style.borderColor = "var(--sage)")}
                  onMouseOut={(e) => (e.currentTarget.style.borderColor = "var(--border)")}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map((msg, i) => (
          <MessageBubble key={i} role={msg.role} content={msg.content} />
        ))}
        {isLoading && <TypingIndicator />}
        {error && (
          <p className="text-xs text-center py-2" style={{ color: "var(--red-soft)" }}>
            {error}
          </p>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div className="px-4 pb-4">
        <div
          className="flex items-end gap-2 rounded-2xl px-4 py-3"
          style={{
            background: "white",
            border: "1px solid var(--border)",
            boxShadow: "0 2px 16px rgba(0,0,0,0.06)",
          }}
        >
          <textarea
            className="flex-1 text-sm bg-transparent outline-none resize-none leading-relaxed"
            style={{ color: "var(--charcoal)", maxHeight: "120px" }}
            rows={1}
            placeholder="Describe your symptoms..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          <button
            onClick={handleSend}
            disabled={isLoading || !input.trim()}
            className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0 transition-all disabled:opacity-40"
            style={{ background: "var(--sage-dark)" }}
          >
            <ArrowUp size={15} color="white" />
          </button>
        </div>
        <p className="text-center text-xs mt-2" style={{ color: "var(--muted)" }}>
          Not a substitute for professional medical advice
        </p>
      </div>
    </div>
  );
}
