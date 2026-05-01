import { useState } from "react";

const CloseIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

export default function QuickViewModal({ product, onClose, onAddToCart }) {
  const [qty, setQty] = useState(1);
  if (!product) return null;

  const { name, image, category, originalPrice, salePrice, bullets = [] } = product;
  const bulletList = bullets.length ? bullets : ["Premium quality construction.", "Handcrafted with care."];

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/50"
      onClick={onClose}
    >
      <div
        className="relative bg-white rounded w-[700px] max-w-[95vw] flex overflow-hidden"
        style={{ animation: "fadeUp .25s ease" }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 z-10 w-8 h-8 flex items-center justify-center text-gray-600 hover:text-red-600 transition-colors"
        >
          <CloseIcon />
        </button>

        {/* Image */}
        <div className="w-[45%] bg-[#f0f3f8] flex items-center justify-center">
          {image ? (
            <img src={image} alt={name} className="w-full h-full object-contain p-6"
              onError={(e) => e.target.src = 'https://via.placeholder.com/400x400?text=No+Image'}
            />
          ) : (
            <div className="w-24 h-24 text-gray-300">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                <rect x="3" y="3" width="18" height="18" rx="2" />
                <circle cx="8.5" cy="8.5" r="1.5" />
                <polyline points="21 15 16 10 5 21" />
              </svg>
            </div>
          )}
        </div>

        {/* Details */}
        <div className="flex-1 p-7">
          <h2 className="text-[18px] font-bold text-gray-900 leading-snug mb-3">{name}</h2>
          <div className="flex items-center gap-3 mb-4">
            {originalPrice > 0 && (
              <span className="text-[14px] text-gray-400 line-through">
                Rs {originalPrice.toLocaleString()}
              </span>
            )}
            <span className="text-[18px] font-bold text-red-600">
              Rs {salePrice.toLocaleString()}
            </span>
          </div>

          {/* Bullets */}
          <ul className="space-y-2 mb-5">
            {bulletList.map((b, i) => (
              <li key={i} className="flex items-start gap-2 text-[13px] text-gray-700">
                <span className="shrink-0 mt-[5px] w-[5px] h-[5px] rounded-full bg-gray-500" />
                {b}
              </li>
            ))}
          </ul>

          {/* Quantity */}
          <div className="flex items-center gap-3 mb-5">
            <button
              onClick={() => setQty((q) => Math.max(1, q - 1))}
              className="w-8 h-8 border border-gray-300 flex items-center justify-center text-gray-700 hover:border-red-400 text-lg leading-none"
            >
              −
            </button>
            <input
              type="number"
              min={1}
              value={qty}
              onChange={(e) => setQty(Math.max(1, parseInt(e.target.value) || 1))}
              className="w-12 h-8 border border-gray-300 text-center text-[14px]"
            />
            <button
              onClick={() => setQty((q) => q + 1)}
              className="w-8 h-8 border border-gray-300 flex items-center justify-center text-gray-700 hover:border-red-400 text-lg leading-none"
            >
              +
            </button>
          </div>

          <button
            onClick={() => { onAddToCart(product, qty); onClose(); }}
            className="px-6 h-10 bg-red-600 hover:bg-red-700 text-white text-[11px] font-bold uppercase tracking-widest transition-colors"
          >
            ADD TO CART
          </button>
        </div>
      </div>

      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(16px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
