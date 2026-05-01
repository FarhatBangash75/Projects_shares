
import { useCart } from "../../Context/CartContext";

export default function CartItem({ item }) {
  const { updateQty, removeItem } = useCart();

  return (
    <>
      <div className="ci-desktop hidden md:grid grid-cols-[48px_1fr_130px_160px_130px] items-center gap-3 py-5 border-b border-gray-200">
        {/* Remove */}
        <button
          className="ci-remove bg-none border-none cursor-pointer text-xl text-gray-400 hover:text-red-700"
          onClick={() => removeItem(item.id)}
          title="Remove"
        >
          ×
        </button>

        {/* Image + Name */}
        <div className="ci-product flex items-center gap-3">
          <img src={item.image} alt={item.name} className="ci-img w-16 h-16 object-cover border"
            onError={(e) => e.target.src = 'https://via.placeholder.com/64x64?text=No+Image'}
          />
          <span className="ci-name text-sm text-gray-800">{item.name}</span>
        </div>

        {/* Price */}
        <div className="ci-price text-sm text-gray-800">Rs {item.price.toLocaleString()}</div>

        {/* Qty stepper */}
        <div className="ci-qty-wrap flex items-stretch border border-gray-300 w-fit">
          <button
            className="ci-qty-btn px-2 text-sm text-gray-700 hover:bg-gray-100"
            onClick={() => updateQty(item.id, item.qty - 1)}
          >
            -
          </button>
          <span className="ci-qty-val px-3 text-sm flex items-center justify-center border-x border-gray-300">
            {item.qty}
          </span>
          <button
            className="ci-qty-btn px-2 text-sm text-gray-700 hover:bg-gray-100"
            onClick={() => updateQty(item.id, item.qty + 1)}
          >
            +
          </button>
        </div>

        {/* Subtotal */}
        <div className="ci-subtotal text-sm font-bold text-red-700">
          Rs {(item.price * item.qty).toLocaleString()}
        </div>
      </div>

      {/* mobile card */}
      <div className="ci-mobile block md:hidden border-b border-gray-200 py-4">
        <div className="ci-mobile-top flex gap-3 items-start">
          <img src={item.image} alt={item.name} className="ci-mobile-img w-16 h-16 object-cover border" />
          <div className="ci-mobile-details flex-1 min-w-0">
            <div className="ci-mobile-name-row flex justify-between items-start gap-2 mb-2">
              <span className="ci-mobile-name text-sm font-medium text-gray-800">{item.name}</span>
              <button
                className="ci-mobile-remove text-lg text-gray-400 hover:text-red-700"
                onClick={() => removeItem(item.id)}
              >
                ×
              </button>
            </div>

            <div className="ci-mobile-row flex justify-between items-center mb-1">
              <span className="ci-mobile-label text-xs text-gray-500">Price</span>
              <span className="ci-mobile-val text-sm text-gray-800">
                Rs {item.price.toLocaleString()}
              </span>
            </div>

            <div className="ci-mobile-row flex justify-between items-center mb-1">
              <span className="ci-mobile-label text-xs text-gray-500">Quantity</span>
              <div className="ci-qty-wrap flex items-stretch border border-gray-300 w-fit">
                <button
                  className="ci-qty-btn px-2 text-sm text-gray-700 hover:bg-gray-100"
                  onClick={() => updateQty(item.id, item.qty - 1)}
                >
                  -
                </button>
                <span className="ci-qty-val px-3 text-sm flex items-center justify-center border-x border-gray-300">
                  {item.qty}
                </span>
                <button
                  className="ci-qty-btn px-2 text-sm text-gray-700 hover:bg-gray-100"
                  onClick={() => updateQty(item.id, item.qty + 1)}
                >
                  +
                </button>
              </div>
            </div>

            <div className="ci-mobile-row flex justify-between items-center">
              <span className="ci-mobile-label text-xs text-gray-500">Subtotal</span>
              <span className="ci-mobile-subtotal text-sm font-bold text-red-700">
                Rs {(item.price * item.qty).toLocaleString()}
              </span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}