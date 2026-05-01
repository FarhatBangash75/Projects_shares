import { useCart } from "../../Context/CartContext";

export default function CartTables({ item }) {
  const { updateQty, removeItem } = useCart();

  return (
    <>
      <div className="ci-desktop">
        {/* Remove */}
        <button
          className="ci-remove"
          onClick={() => removeItem(item.id)}
          title="Remove"
        >
          ×
        </button>

        {/* Image + Name */}
        <div className="ci-product">
          <img src={item.image} alt={item.name} className="ci-img"
            onError={(e) => e.target.src = 'https://via.placeholder.com/64x64?text=No+Image'}
          />
          <span className="ci-name">{item.name}</span>
        </div>

        {/* Price */}
        <div className="ci-price">Rs {item.price.toLocaleString()}</div>

        {/* Qty stepper */}
        <div className="ci-qty-wrap">
      <button
        className="ci-qty-btn h-9 px-3 hover:bg-red-500 hover:text-white transition-colors"
        onClick={() => updateQty(item.id, item.qty - 1)}
      >
        -
      </button>
          <span className="ci-qty-val">{item.qty}</span>
        <button
          className="ci-qty-btn h-9 px-3 hover:bg-red-500 hover:text-white transition-colors"
          onClick={() => updateQty(item.id, item.qty + 1)}
        >
          +
        </button>
        </div>

        {/* Subtotal */}
        <div className="ci-subtotal">
          Rs {(item.price * item.qty).toLocaleString()}
        </div>
      </div>
     {/* mobile */}
      <div className="ci-mobile">
        <div className="ci-mobile-top">
          <img src={item.image} alt={item.name} className="ci-mobile-img"
            onError={(e) => e.target.src = 'https://via.placeholder.com/64x64?text=No+Image'}
          />
          <div className="ci-mobile-details">
            <div className="ci-mobile-name-row">
              <span className="ci-mobile-name">{item.name}</span>
              <button
                className="ci-mobile-remove"
                onClick={() => removeItem(item.id)}
              >
                ×
              </button>
            </div>

            <div className="ci-mobile-row">
              <span className="ci-mobile-label">Price</span>
              <span className="ci-mobile-val">
                Rs {item.price.toLocaleString()}
              </span>
            </div>

            <div className="ci-mobile-row h-40">
              <span className="ci-mobile-label">Quantity</span>
              <div className="ci-qty-wrap">
            <button
              className="ci-qty-btn h-9 px-3 hover:bg-red-500 hover:text-white transition-colors"
              onClick={() => updateQty(item.id, item.qty - 1)}
            >
              -
            </button>
                <span className="ci-qty-val">{item.qty}</span>
            <button
              className="ci-qty-btn h-9 px-3 hover:bg-red-500 hover:text-white transition-colors"
              onClick={() => updateQty(item.id, item.qty + 1)}
            >
              +
            </button>
              </div>
            </div>

            <div className="ci-mobile-row">
              <span className="ci-mobile-label">Subtotal</span>
              <span className="ci-mobile-subtotal">
                Rs {(item.price * item.qty).toLocaleString()}
              </span>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .ci-desktop { display: none; }
        @media (min-width: 768px) {
          .ci-desktop { display: grid; }
          .ci-mobile { display: none; } 
        }

        .ci-mobile { display: block; }*/
      `}</style>
    </>
  );
}