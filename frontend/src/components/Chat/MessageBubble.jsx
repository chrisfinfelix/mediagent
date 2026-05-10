// ── Message bubble ───────────────────────────────────────────
export default function MessageBubble({ role, content }) {
  const isUser = role === "user";

  return (
    <div className={`msg-appear flex ${isUser ? "justify-end" : "justify-start"}`}>
      {!isUser && (
        <div className="w-7 h-7 rounded-full bg-sage-light border border-sage flex items-center justify-center shrink-0 mr-2 mt-1 text-xs">
          ✦
        </div>
      )}
      <div
        style={{
          background: isUser
            ? "linear-gradient(135deg, #4A6B4C, #7C9A7E)"
            : "white",
          color: isUser ? "white" : "var(--charcoal)",
          borderRadius: isUser ? "18px 18px 4px 18px" : "18px 18px 18px 4px",
          boxShadow: isUser ? "none" : "0 2px 12px rgba(0,0,0,0.06)",
          border: isUser ? "none" : "1px solid var(--border)",
        }}
        className="max-w-[78%] px-4 py-3 text-sm leading-relaxed"
      >
        {content}
      </div>
    </div>
  );
}
