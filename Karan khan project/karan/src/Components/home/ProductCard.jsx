import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../../Context/CartContext";
import { useWishlist } from "../../Context/WishListContext";
import { useCompare } from "../../Context/CompareContext";
import QuickViewModal from "./QuickView";

// icons
const HeartIcon = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
  </svg>
);
const CartIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="9" cy="21" r="1"/>
    <circle cx="20" cy="21" r="1"/>
    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
  </svg>
);
const SearchIcon = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8"/>
    <line x1="21" y1="21" x2="16.65" y2="16.65"/>
  </svg>
);
const CompareIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="23 4 23 10 17 10"/>
    <polyline points="1 20 1 14 7 14"/>
    <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/>
  </svg>
);
const ChevronLeft = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="15 18 9 12 15 6"/>
  </svg>
);
const ChevronRight = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="9 18 15 12 9 6"/>
  </svg>
);



export function ProductCard({ product }) {
  const [hovered, setHovered] = useState(false);
  const [btnHovered, setBtnHovered] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [quickViewOpen, setQuickViewOpen] = useState(false);

  const { addItem } = useCart();
  const { addWishlist } = useWishlist();
  const { addCompare } = useCompare();

  const {
    id,
    name,
    category,
    image,
    originalPrice = 0,
    salePrice = 0,
    discount,
    bullets = [],
    slug
  } = product;


  const bulletList = bullets.length ? bullets : ["Premium quality construction.", "Handcrafted with care."];

  const handleAddWishlist=(e,product)=>{
    e.preventDefault();
    e.stopPropagation();
    console.log("This is wishlist",product)
    if(!product) return;
    addWishlist(product)
  }

const handleAddCompare=(e)=>{
  e.preventDefault();
  e.stopPropagation();
  console.log("Thisi is compare page")
  if(!product) return;
  addCompare(product)
}

const handleAddCart = (e) => {
  e.preventDefault();
  e.stopPropagation();

  console.log("Add to cart clicked", product);

  if (!product) return;

  addItem({
    id: product.id || product.slug,
    name: product.name,
    image: product.image,
    price: product.salePrice ?? product.price ?? 0,
  }, 1);
};
  return (
    <div
      className="relative group">
      <div aria-hidden="true" className="invisible">
        <div style={{ paddingBottom: "100%" }} />     
        <div className="px-2 pt-2 pb-2">
          <p className="text-[12px] font-medium leading-snug mb-1 line-clamp-2">{name}</p>
          <p className="text-[10px] mb-1">{category}</p>
          <p className="text-[12px] font-bold">Rs {salePrice.toLocaleString()}</p>
        </div>
        <div className="md:hidden h-[40px]" />
      </div>

      <div
        className="absolute inset-x-0 top-0 bg-white border border-gray-200 z-10 transition-all duration-300"
        style={{ boxShadow: hovered ? "0 4px 20px rgba(0,0,0,0.1)" : "none", zIndex: hovered ? 40 : 10 }}
        onMouseEnter={() => { setHovered(true);  }}
        onMouseLeave={() => { setHovered(false); setBtnHovered(false); }}
      >
        {/* Alibaba-style Discount Badge */}
        {discount && (
          <div className="absolute top-0 left-0 z-20">
            <div className="bg-orange-500 text-white text-[10px] font-bold px-2 py-1 rounded-br-lg">
              {discount}
            </div>
          </div>
        )}
        
        {/* Compare Button */}
        <div onClick={(e)=>handleAddCompare(e,product)}
          className="absolute top-2 right-2 z-20 w-8 h-8 bg-white/90 backdrop-blur rounded-full shadow flex items-center justify-center text-gray-400 hover:text-orange-600 cursor-pointer transition-all duration-200"
          style={{ opacity: hovered ? 1 : 0, transform: hovered ? "scale(1)" : "scale(0.8)", pointerEvents: hovered ? "auto" : "none" }}
        >
          <CompareIcon />
        </div>

        <Link to={`/product/${slug || id}`} className="block">
          <div
            className="relative overflow-hidden bg-gray-50"
            style={{
              paddingBottom: "100%",
            }}
          >
            {image ? (
              <img
                src={image} alt={name}
                className="absolute inset-0 w-full h-full object-contain p-2"
                onError={(e) => e.target.src = 'https://via.placeholder.com/400x400?text=No+Image'}
                style={{ transform: hovered ? "scale(1.05)" : "scale(1)", transition: "transform 0.3s ease" }}
              />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center text-gray-300">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                  <rect x="3" y="3" width="18" height="18" rx="2"/>
                  <circle cx="8.5" cy="8.5" r="1.5"/>
                  <polyline points="21 15 16 10 5 21"/>
                </svg>
              </div>
            )}
          </div>
        </Link>
        
        {/* Product Info */}
        <div className="px-2 py-2 text-center">
          <Link to={`/product/${slug || id}`}>
            <h3 className="text-[12px] font-medium text-gray-800 leading-snug mb-1 hover:text-orange-600 transition-colors line-clamp-2">
              {name}
            </h3>
          </Link>
          <p className="text-[10px] text-gray-400 mb-1">{category}</p>
          <div className="flex items-center justify-center gap-1">
            {originalPrice > salePrice && <span className="text-[10px] text-gray-400 line-through">Rs {originalPrice.toLocaleString()}</span>}
            <span className="text-[14px] font-bold text-orange-600">Rs {salePrice.toLocaleString()}</span>
          </div>
        </div>
        
          {/* desktop bar - Alibaba Style */}
         <div
          className="hidden md:block overflow-hidden border-t border-gray-100"
          style={{
            maxHeight: hovered ? "160px" : "0px",
            opacity:   hovered ? 1 : 0,
            transition: "max-height 0.3s ease, opacity 0.2s ease",
          }}
        >
          {/* Bullets */}
          <div className="px-3 pt-2 pb-2 bg-gray-50">
            <ul className="space-y-1">
              {bulletList.slice(0, 3).map((b, i) => (
                <li key={i} className="flex items-start gap-2 text-[11px] text-gray-600">
                  <span className="shrink-0 mt-[4px] w-1.5 h-1.5 rounded-full bg-orange-400 inline-block" />
                  <span className="line-clamp-1">{b}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Action bar */}
          <div className="flex items-center border-t border-gray-200">
            <button onClick={(e)=>handleAddWishlist(e,product)} className="flex-1 h-9 flex items-center justify-center text-gray-500 hover:text-orange-600 transition-colors border-r border-gray-200 text-[11px]">
              <HeartIcon />
              <span className="ml-1">Wishlist</span>
            </button>
            <button
              onClick={(e)=>handleAddCart(e,product)}
              className="flex-1 h-9 flex items-center justify-center bg-orange-500 hover:bg-orange-600 text-white text-[11px] font-medium transition-colors"
              onMouseEnter={() => setBtnHovered(true)}
              onMouseLeave={() => setBtnHovered(false)}
            >
              <CartIcon />
              <span className="ml-1">Add to Cart</span>
            </button>
         <button
        className="w-9 h-9 flex items-center justify-center text-gray-500 hover:text-orange-600 transition-colors border-l border-gray-200"
        onClick={(e) => { 
          e.preventDefault(); 
          e.stopPropagation(); 
          setQuickViewOpen(true); 
        }}
      >
        <SearchIcon />
      </button>

          </div>
        </div>

          {/* show on mobile  */}
        {!mobileOpen && (
          <button
            className="md:hidden absolute bottom-2 right-2 z-20 w-9 h-9 bg-orange-500 rounded-full shadow-md flex items-center justify-center text-white active:scale-95 transition-all"
            onClick={(e) => { e.preventDefault(); setMobileOpen(true); }}
          >
            <CartIcon />
          </button>
        )}
        <div
          className="md:hidden overflow-hidden border-t border-gray-100"
          style={{
            maxHeight:  mobileOpen ? "48px" : "0px",
            opacity:    mobileOpen ? 1 : 0,
            transition: "max-height 0.3s ease, opacity 0.25s ease",
          }}
        >
          <div className="flex items-center h-[48px]">
            <button onClick={(e)=>handleAddWishlist(e,product)} className="w-10 h-full flex items-center justify-center text-gray-500 active:text-orange-600 border-r border-gray-100 shrink-0">
              <HeartIcon />
            </button>
            <button onClick={(e)=>handleAddCart(e,product)} className="flex-1 h-full flex items-center justify-center gap-1.5 bg-orange-500 active:bg-orange-600 text-white">
              <span className="text-[11px] font-medium">Add to Cart</span>
            </button>
            <button className="w-10 h-full flex items-center justify-center text-gray-500 active:text-orange-600 border-l border-gray-100 shrink-0">
              <SearchIcon />
            </button>
          </div>
        </div>
        <div className="md:hidden" style={{ height: mobileOpen ? "0" : "32px" }} />

      </div>
      {/* quickview modal */}
      {quickViewOpen && (
        <QuickViewModal
          product={product}
          onClose={() => setQuickViewOpen(false)}
          onAddToCart={(prod, qty) => addItem({
            id: prod.id || prod.slug,
            name: prod.name,
            image: prod.image,
            price: prod.salePrice ?? prod.price ?? 0,
          }, qty)}
        />
      )}
    </div>
  );
}