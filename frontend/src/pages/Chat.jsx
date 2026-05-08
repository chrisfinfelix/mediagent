import { useState } from "react";
import { AlertCircle } from "lucide-react";
import ChatWindow from "../components/Chat/ChatWindow";
import MedicineCard from "../components/Medicine/MedicineCard";
import CartSummary from "../components/Cart/CartSummary";

// ── /chat — main application page ───────────────────────────
export default function ChatPage() {
  const [result, setResult] = useState(null);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <header className="bg-white border-b px-6 py-4 flex items-center justify-between">
        <div>
          <h1 className="text-lg font-semibold text-gray-900">MediAgent</h1>
          <p className="text-xs text-gray-400">AI Medical Assistant</p>
        </div>
      </header>

      {/* Body */}
      <div className="flex flex-1 overflow-hidden max-w-6xl mx-auto w-full gap-4 p-4">

        {/* Chat panel */}
        <div className="flex-1 bg-white rounded-2xl border shadow-sm flex flex-col min-h-0">
          <ChatWindow onResult={setResult} />
        </div>

        {/* Right sidebar */}
        <div className="w-80 flex flex-col gap-4">

          {/* Emergency warning */}
          {result?.emergencyWarning && (
            <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex gap-2">
              <AlertCircle size={16} className="text-red-600 shrink-0 mt-0.5" />
              <p className="text-sm text-red-700 font-medium">
                This may be a medical emergency. Please call emergency services immediately.
              </p>
            </div>
          )}

          {/* Condition summary */}
          {result && (
            <div className="bg-white border rounded-xl p-4 shadow-sm">
              <p className="text-xs text-gray-400 uppercase tracking-wide mb-1">Likely condition</p>
              <p className="font-semibold text-gray-900">{result.condition}</p>
              <span className={`inline-block mt-1 px-2 py-0.5 rounded-full text-xs font-medium ${
                result.severity === "high"
                  ? "bg-red-100 text-red-700"
                  : result.severity === "medium"
                  ? "bg-amber-100 text-amber-700"
                  : "bg-green-100 text-green-700"
              }`}>
                {result.severity} severity
              </span>
            </div>
          )}

          {/* Medicine cards */}
          {result?.medicines?.length > 0 && (
            <div className="space-y-3">
              <p className="text-xs text-gray-400 uppercase tracking-wide px-1">Recommended medicines</p>
              {result.medicines.map((med, i) => (
                <MedicineCard key={i} medicine={med} amazonProduct={null} />
              ))}
            </div>
          )}

          {/* Cart */}
          <div className="bg-white border rounded-xl p-4 shadow-sm">
            <p className="text-xs text-gray-400 uppercase tracking-wide mb-3">Your cart</p>
            <CartSummary />
          </div>
        </div>
      </div>
    </div>
  );
}
