import { useState } from "react";
import { AlertCircle, Stethoscope } from "lucide-react";
import ChatWindow from "../components/Chat/ChatWindow";
import MedicineCard from "../components/Medicine/MedicineCard";

// ── Main chat page ────────────────────────────────────────────
export default function ChatPage() {
  const [result, setResult] = useState(null);

  return (
    <div className="min-h-screen flex flex-col" style={{ background: "var(--cream)" }}>

      {/* Header */}
      <header
        className="px-6 py-4 flex items-center justify-between"
        style={{
          background: "var(--warm-white)",
          borderBottom: "1px solid var(--border)",
        }}
      >
        <div className="flex items-center gap-3">
          <div
            className="w-8 h-8 rounded-xl flex items-center justify-center"
            style={{ background: "var(--sage-light)" }}
          >
            <Stethoscope size={16} style={{ color: "var(--sage-dark)" }} />
          </div>
          <div>
            <h1
              className="font-serif italic text-lg leading-none"
              style={{ color: "var(--charcoal)" }}
            >
              MediAgent
            </h1>
            <p className="text-xs leading-none mt-0.5" style={{ color: "var(--muted)" }}>
              AI Medical Assistant
            </p>
          </div>
        </div>

        {/* Status pill */}
        <div
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium"
          style={{
            background: "var(--sage-light)",
            color: "var(--sage-dark)",
            border: "1px solid #C5D9C6",
          }}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-green-500 inline-block" />
          Online
        </div>
      </header>

      {/* Body */}
      <div className="flex flex-1 overflow-hidden max-w-6xl mx-auto w-full gap-5 p-5">

        {/* Chat panel */}
        <div
          className="flex-1 flex flex-col min-h-0 rounded-3xl overflow-hidden"
          style={{
            background: "var(--warm-white)",
            border: "1px solid var(--border)",
            boxShadow: "0 4px 24px rgba(0,0,0,0.04)",
          }}
        >
          <ChatWindow onResult={setResult} />
        </div>

        {/* Right sidebar */}
        <div className="w-72 flex flex-col gap-4 overflow-y-auto pb-2">

          {/* Emergency warning */}
          {result?.emergencyWarning && (
            <div
              className="rounded-2xl p-4 flex gap-3"
              style={{
                background: "var(--red-light)",
                border: "1px solid #F5C5C5",
              }}
            >
              <AlertCircle size={16} style={{ color: "var(--red-soft)" }} className="shrink-0 mt-0.5" />
              <p className="text-xs leading-relaxed" style={{ color: "var(--red-soft)" }}>
                <strong>Emergency warning.</strong> This may require immediate medical attention. Please call emergency services.
              </p>
            </div>
          )}

          {/* Condition card */}
          {result && (
            <div
              className="rounded-2xl p-4"
              style={{
                background: "var(--warm-white)",
                border: "1px solid var(--border)",
              }}
            >
              <p
                className="text-xs font-semibold uppercase tracking-widest mb-2"
                style={{ color: "var(--muted)" }}
              >
                Likely Condition
              </p>
              <p className="font-serif italic text-lg leading-snug mb-2" style={{ color: "var(--charcoal)" }}>
                {result.condition}
              </p>
              <span
                className="inline-block px-2.5 py-1 rounded-full text-xs font-semibold"
                style={{
                  background:
                    result.severity === "high"
                      ? "var(--red-light)"
                      : result.severity === "medium"
                      ? "var(--amber-light)"
                      : "var(--sage-light)",
                  color:
                    result.severity === "high"
                      ? "var(--red-soft)"
                      : result.severity === "medium"
                      ? "var(--amber)"
                      : "var(--sage-dark)",
                }}
              >
                {result.severity} severity
              </span>

              {result.doctorAdvice && (
                <p className="text-xs mt-3 leading-relaxed" style={{ color: "var(--muted)" }}>
                  ⚕️ Doctor consultation recommended
                </p>
              )}
            </div>
          )}

          {/* Medicine cards */}
          {result?.medicines?.length > 0 && (
            <div className="space-y-3">
              <p
                className="text-xs font-semibold uppercase tracking-widest px-1"
                style={{ color: "var(--muted)" }}
              >
                Recommended Medicines
              </p>
              {result.medicines.map((med, i) => (
                <MedicineCard key={i} medicine={med} />
              ))}
            </div>
          )}

          {/* Empty state */}
          {!result && (
            <div
              className="rounded-2xl p-5 text-center"
              style={{
                background: "var(--warm-white)",
                border: "1px solid var(--border)",
              }}
            >
              <p className="font-serif italic text-2xl mb-2">✦</p>
              <p className="text-xs leading-relaxed" style={{ color: "var(--muted)" }}>
                Your recommendations will appear here after you describe your symptoms.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
