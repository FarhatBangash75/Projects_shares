import { useState } from "react";
import { useCart } from "../../Context/CartContext";
import { Heart ,ShoppingCart } from "lucide-react";
export default function RelatedProductCard({ product }) {
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const {addItem} = useCart();


  return (
    <div className="group border border-gray-200 rounded overflow-hidden hover:shadow-md transition-shadow bg-white"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}>
      <div className="relative overflow-hidden">
        <div className="absolute top-2 left-2 z-10 bg-red-600 text-white text-xs font-bold px-2 py-0.5 rounded">
          -{product.discount}%
        </div>
        <button onClick={() => setIsWishlisted(p => !p)}
          className={`absolute top-2 right-2 z-10 w-7 h-7 rounded-full bg-white shadow flex items-center justify-center transition-all ${isHovered ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}>
          <Heart size={13} className={isWishlisted ? 'text-red-500 fill-red-500' : 'text-gray-500'} />
        </button>
        <a href="#">
          <img src={product.img} alt={product.name}
            className="w-full aspect-square object-cover group-hover:scale-105 transition-transform duration-300"
            onError={(e) => e.target.src = 'https://via.placeholder.com/300x300?text=No+Image'}
          />
        </a>
        <button onClick={() => addItem(product)}
          className={`absolute bottom-0 left-0 right-0 bg-red-600 text-white text-xs font-bold uppercase tracking-wider py-2.5 transition-all duration-300 flex items-center justify-center gap-1.5 ${isHovered ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'}`}>
          <ShoppingCart size={12} /> Add to Cart
        </button>
      </div>
      <div className="p-3">
        <p className="text-xs text-gray-400 mb-1">{product.category}</p>
        <a href="#" className="text-xs font-semibold text-gray-800 leading-snug hover:text-red-600 transition-colors line-clamp-2 block mb-2">
          {product.name}
        </a>
        <div className="flex items-center gap-2">
          <span className="text-xs text-gray-400 line-through">Rs {product.original.toLocaleString()}</span>
          <span className="text-sm font-bold text-red-600">Rs {product.sale.toLocaleString()}</span>
        </div>
      </div>
    </div>
  );
}