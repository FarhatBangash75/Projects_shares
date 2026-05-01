import { Link } from "react-router-dom";
import { useCart } from "../../Context/CartContext";
import EmptyCartIcon from "./EmptyCart";
import { useAuth } from "../../Context/AuthContext";
import { useNavigate } from "react-router-dom";

function CartDrawer() {
  const { open, closeCart, items, removeItem, updateQty, total } = useCart();
  const { user } = useAuth();
const navigate = useNavigate();

const handleCheckout = () => {
  closeCart();
  if (user) {
    navigate("/checkout");
  } else {
    navigate("/login", { state: { from: "/checkout" } });
  }
};

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 bg-black/40 z-[500] transition-opacity duration-300
          ${open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
        onClick={closeCart}
      />
      <div
        className={`fixed top-0 right-0 h-full bg-white z-[600] flex flex-col
          shadow-2xl transition-transform duration-300 ease-in-out
          w-[320px] sm:w-[360px]
          ${open ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-200">
          <h2 className="text-[15px] font-bold text-gray-800 uppercase tracking-wide">
            Shopping cart
          </h2>
          <button
            onClick={closeCart}
            className="flex items-center gap-1 text-xs text-gray-500 hover:text-gray-800 transition-colors"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
            <span className="font-semibold">Close</span>
          </button>
        </div>
           {/* empty state */}
        <div className="flex-1 overflow-y-auto">

          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-5 px-6 pb-16">
              <EmptyCartIcon />
              <p className="text-sm text-gray-500 font-medium">No products in the cart.</p>
              <Link
                to="/shop"
                onClick={closeCart}
                className="bg-red-600 hover:bg-red-700 text-white text-xs font-bold uppercase tracking-widest px-6 py-3 transition-colors"
              >
                RETURN TO SHOP
              </Link>
            </div>
          ) : (
            <ul className="divide-y divide-gray-100 px-5">
              {items.map(item => (
                <li key={item.id} className="flex gap-3 py-4">
                  {/* Image */}
                  <div className="w-16 h-16 bg-gray-100 shrink-0 flex items-center justify-center overflow-hidden">
                    {item.image
                      ? <img src={item.image} alt={item.name} className="w-full h-full object-contain p-1"
                          onError={(e) => e.target.src = 'https://via.placeholder.com/64x64?text=No+Image'}
                        />
                      : <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#ccc" strokeWidth="1"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
                    }
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <Link
                      to={`/product/${item.slug || item.id}`}
                      onClick={closeCart}
                      className="text-[13px] font-semibold text-gray-800 hover:text-red-600 line-clamp-2 leading-snug transition-colors"
                    >
                      {item.name}
                    </Link>

                    {/* Qty controls */}
                    <div className="flex items-center gap-2 mt-2">
                      <button
                        onClick={() => updateQty(item.id, item.qty - 1)}
                        className="w-6 h-6 border border-gray-300 flex items-center justify-center text-gray-600 hover:border-red-600 hover:text-red-600 transition-colors text-sm font-bold"
                      >−</button>
                      <span className="text-[13px] font-semibold w-5 text-center">{item.qty}</span>
                      <button
                        onClick={() => updateQty(item.id, item.qty + 1)}
                        className="w-6 h-6 border border-gray-300 flex items-center justify-center text-gray-600 hover:border-red-600 hover:text-red-600 transition-colors text-sm font-bold"
                      >+</button>
                    </div>

                    {/* Price */}
                    <p className="text-[13px] font-bold text-red-600 mt-1">
                      Rs {(Number(item.salePrice || 0) * Number(item.qty)).toLocaleString()}
                    </p>
                  </div>

                  {/* Remove */}
                  <button
                    onClick={() => removeItem(item.id)}
                    className="text-gray-400 hover:text-red-600 transition-colors shrink-0 self-start pt-0.5"
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                      <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                    </svg>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
        {items.length > 0 && (
          <div className="border-t border-gray-200 px-5 py-4 space-y-3">
            {/* Subtotal */}
            <div className="flex items-center justify-between text-sm">
              <span className="font-semibold text-gray-700">Subtotal:</span>
              <span className="font-bold text-gray-900">
                Rs {Number(total || 0).toLocaleString()}
              </span>
            </div>

            {/* Buttons */}
            <Link
              to="/cart"
              onClick={closeCart}
              className="block w-full text-center border-2 border-gray-800 text-gray-800 hover:bg-gray-800 hover:text-white text-xs font-bold uppercase tracking-widest py-3 transition-colors"
            >
              VIEW CART
            </Link>
              <button
                onClick={handleCheckout}
                className="block w-full text-center bg-red-600 hover:bg-red-700 text-white text-xs font-bold uppercase tracking-widest py-3 transition-colors"
              >
                CHECKOUT
              </button>
          </div>
        )}
      </div>
    </>
  );
}

export default CartDrawer;