import { ShoppingCart, ExternalLink, Trash2 } from "lucide-react";
import useStore from "../../store";
import { createCart } from "../../services/api";

// ── Cart summary panel shown before Amazon redirect ──────────
export default function CartSummary() {
  const { cartItems, removeFromCart, clearCart } = useStore();

  async function handleCheckout() {
    if (cartItems.length === 0) return;
    try {
      const { cartUrl } = await createCart(
        cartItems.map((i) => ({ asin: i.asin, quantity: i.quantity }))
      );
      window.open(cartUrl, "_blank");
    } catch {
      alert("Failed to open cart. Please try again.");
    }
  }

  if (cartItems.length === 0) {
    return (
      <div className="text-center text-gray-400 py-8">
        <ShoppingCart size={32} className="mx-auto mb-2 opacity-40" />
        <p className="text-sm">No medicines in cart yet.</p>
      </div>
    );
  }

  return (
    <div>
      <div className="space-y-2 mb-4">
        {cartItems.map((item) => (
          <div key={item.asin} className="flex items-center justify-between gap-2 border rounded-lg p-3">
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 truncate">{item.title}</p>
              {item.price && <p className="text-xs text-gray-500">{item.price}</p>}
            </div>
            <button
              onClick={() => removeFromCart(item.asin)}
              className="text-gray-400 hover:text-red-500 transition"
            >
              <Trash2 size={14} />
            </button>
          </div>
        ))}
      </div>

      <div className="flex gap-2">
        <button
          onClick={clearCart}
          className="flex-1 border border-gray-300 rounded-lg py-2 text-sm text-gray-600 hover:bg-gray-50 transition"
        >
          Clear cart
        </button>
        <button
          onClick={handleCheckout}
          className="flex-1 bg-amber-500 text-white rounded-lg py-2 text-sm font-medium hover:bg-amber-600 transition flex items-center justify-center gap-2"
        >
          <ExternalLink size={14} />
          Buy on Amazon
        </button>
      </div>
    </div>
  );
}
