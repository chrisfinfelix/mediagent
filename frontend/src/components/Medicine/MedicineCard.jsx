import { ExternalLink, AlertTriangle, Pill } from "lucide-react";

// ── Medicine card ─────────────────────────────────────────────
export default function MedicineCard({ medicine }) {
  return (
    <div
      className="medicine-card rounded-2xl p-4 bg-white"
      style={{ border: "1px solid var(--border)" }}
    >
      {/* Header */}
      <div className="flex items-start gap-3 mb-3">
        <div
          className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
          style={{ background: "var(--sage-light)" }}
        >
          <Pill size={16} style={{ color: "var(--sage-dark)" }} />
        </div>
        <div>
          <h3 className="font-semibold text-sm" style={{ color: "var(--charcoal)" }}>
            {medicine.name}
          </h3>
          <p className="text-xs mt-0.5" style={{ color: "var(--muted)" }}>
            {medicine.dosage}
          </p>
        </div>
      </div>

      {/* Purpose */}
      <p className="text-xs mb-3 leading-relaxed" style={{ color: "var(--charcoal)" }}>
        <span className="font-medium">Purpose: </span>
        {medicine.purpose}
      </p>

      {/* Warning */}
      {medicine.warnings && (
        <div
          className="flex gap-2 text-xs rounded-xl p-3 mb-3 leading-relaxed"
          style={{
            background: "var(--amber-light)",
            color: "var(--amber)",
          }}
        >
          <AlertTriangle size={12} className="shrink-0 mt-0.5" />
          <span>{medicine.warnings}</span>
        </div>
      )}

      {/* Amazon button */}
      <div className="pt-3" style={{ borderTop: "1px solid var(--border)" }}>
        {medicine.amazonSearchUrl ? (
          <a
            href={medicine.amazonSearchUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all"
            style={{
              background: "var(--charcoal)",
              color: "white",
              letterSpacing: "0.02em",
            }}
            onMouseOver={(e) => (e.currentTarget.style.background = "var(--sage-dark)")}
            onMouseOut={(e) => (e.currentTarget.style.background = "var(--charcoal)")}
          >
            <ExternalLink size={12} />
            Search on Amazon
          </a>
        ) : (
          <p className="text-xs text-center" style={{ color: "var(--muted)" }}>
            Amazon link unavailable
          </p>
        )}
      </div>
    </div>
  );
}
