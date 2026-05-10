// ── Typing indicator ─────────────────────────────────────────
export default function TypingIndicator() {
  return (
    <div className="msg-appear flex justify-start">
      <div className="w-7 h-7 rounded-full bg-sage-light border border-sage flex items-center justify-center shrink-0 mr-2 mt-1 text-xs">
        ✦
      </div>
      <div
        style={{
          background: "white",
          borderRadius: "18px 18px 18px 4px",
          border: "1px solid var(--border)",
          boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
        }}
        className="px-5 py-4 flex gap-1.5 items-center"
      >
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="bounce-dot w-1.5 h-1.5 rounded-full"
            style={{
              background: "var(--sage)",
              animationDelay: `${i * 0.15}s`,
            }}
          />
        ))}
      </div>
    </div>
  );
}
