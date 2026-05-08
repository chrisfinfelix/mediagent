import { ShoppingCart, AlertTriangle, Star } from "lucide-react";
import useStore from "../../store";

// ── Medicine recommendation card ─────────────────────────────
export default function MedicineCard({ medicine, amazonProduct }) {
  const addToCart = useStore((s) => s.addToCart);
  const cartItems = useStore((s) => s.cartItems);
  const inCart = cartItems.some((i) => i.asin === amazonProduct?.asin);

  function handleAddToCart() {
    if (amazonProduct) {
      addToCart({
        asin: amazonProduct.asin,
        title: amazonProduct.title,
        price: amazonProduct.price,
        quantity: 1,
      });
    }
  }

  return (
    <div className="border rounded-xl p-4 bg-white shadow-sm">
      {/* Header */}
      <div className="flex items-start justify-between gap-2 mb-3">
        <div>
          <h3 className="font-semibold text-gray-900">{medicine.name}</h3>
          <p className="text-sm text-gray-500">{medicine.dosage}</p>
        </div>
        {amazonProduct?.rating && (
          <div className="flex items-center gap-1 text-amber-500 text-sm shrink-0">
            <Star size={14} fill="currentColor" />
            <span>{amazonProduct.rating}</span>
          </div>
        )}
      </div>

      {/* Details */}
      <p className="text-sm text-gray-600 mb-2">
        <span className="font-medium">Purpose: </span>{medicine.purpose}
      </p>

      {medicine.warnings && (
        <div className="flex gap-2 text-sm text-amber-700 bg-amber-50 rounded-lg p-2 mb-3">
          <AlertTriangle size={14} className="shrink-0 mt-0.5" />
          <span>{medicine.warnings}</span>
        </div>
      )}

      {/* Amazon info + cart */}
      <div className="flex items-center justify-between mt-3 pt-3 border-t">
        <div>
          {amazonProduct?.price && (
            <p className="text-sm font-medium text-gray-900">{amazonProduct.price}</p>
          )}
          {amazonProduct?.url && (
            <a
              href={amazonProduct.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-blue-600 hover:underline"
            >
              View on Amazon
            </a>
          )}
        </div>

        <button
          onClick={handleAddToCart}
          disabled={inCart || !amazonProduct}
          className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium transition ${
            inCart
              ? "bg-green-100 text-green-700"
              : "bg-blue-600 text-white hover:bg-blue-700"
          } disabled:opacity-50`}
        >
          <ShoppingCart size={14} />
          {inCart ? "Added" : "Add to Cart"}
        </button>
      </div>
    </div>
  );
}
