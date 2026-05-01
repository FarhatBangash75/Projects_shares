import { useCart } from "../../Context/CartContext";
import { useNavigate } from "react-router-dom";

const SHIPPING = 250;

export default function CartTotals() {
  const { subtotal } = useCart();
  const total = subtotal + SHIPPING;
  const navigate = useNavigate();

  const handleCheckout = () => {
    navigate("/checkout");
  };

  return (
    <div className="bg-white border border-gray-200 p-6 rounded-lg shadow-sm w-full md:w-80 space-y-6 mb-5">
      <h2 className="text-lg font-bold text-gray-900 tracking-wide">CART TOTALS</h2>

      {/* Subtotal */}
      <div className="flex justify-between items-center border-b border-gray-200 pb-3">
        <span className="text-gray-700 font-medium">Subtotal</span>
        <span className="text-gray-900 font-medium">Rs {subtotal.toLocaleString()}</span>
      </div>

      {/* Shipping */}
      <div className="flex justify-between items-start border-b border-gray-200 pb-3">
        <span className="text-gray-700 font-medium">Shipment</span>
        <div className="text-right text-sm text-gray-600 space-y-1">
          <div>
            Flat rate: <span className="text-red-600 font-semibold">Rs {SHIPPING.toLocaleString()}</span>
          </div>
          <div>
            Shipping to <strong>Khyber Pakhtunkhwa</strong>
          </div>
          <button
            onClick={() => alert("Change address clicked")}
            className="text-red-600 hover:opacity-80 text-xs font-medium mt-1 transition"
          >
            Change address
          </button>
        </div>
      </div>

      {/* Total */}
      <div className="flex justify-between items-center pt-1 pb-4">
        <span className="text-gray-700 font-bold">Total</span>
        <span className="text-red-600 text-xl font-bold">Rs {total.toLocaleString()}</span>
      </div>

      {/* Checkout Button */}
      <button
        onClick={handleCheckout}
        className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 rounded shadow transition"
      >
        PROCEED TO CHECKOUT
      </button>
    </div>
  );
}