import { useState } from "react";
import { Link } from "react-router-dom";
import QuickViewModal from "../home/QuickView";
import { useWishlist } from "../../Context/WishListContext";
import { useCart } from "../../Context/CartContext";
import { useCompare } from "../../Context/CompareContext";

//icons
const HeartIcon   = () => <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>;
const CartIcon    = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>;
const SearchIcon  = () => <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>;
const CompareIcon = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/></svg>;
const ChevronLeft  = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"/></svg>;
const ChevronRight = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"/></svg>;
const CartSolidIcon = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>;

export function ProductCardShop({ product = {} }) {
  const [hovered, setHovered] = useState(false);
  const [btnHovered, setBtnHovered] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
    const [quickViewOpen, setQuickViewOpen] = useState(false);
    const [isWishlisted, setIsWishlisted] = useState(false);


    const { addItem } = useCart();
  const { addWishlist } = useWishlist();
  const { addCompare } = useCompare();

  const { id, name, category, image, originalPrice = 0, salePrice = 0, discount, bullets = [], slug } = product;
  console.log('📦 ProductCardShop - id:', id, 'name:', name, 'slug:', slug);
  const bulletList = bullets.length ? bullets : ["Premium quality construction.", "Handcrafted with care."];

const handleAddWishlist = (e, product) => {
  e.preventDefault();
  e.stopPropagation();
  if (!product) return;
  addWishlist(product);
  setIsWishlisted(true);
};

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

  return (<>
    <div
      className="relative bg-white border border-gray-200 overflow-hidden"
      style={{
        transition: "transform 0.3s ease, box-shadow 0.3s ease",
        transform: hovered ? "translateY(-6px)" : "translateY(0)",
        boxShadow: hovered ? "0 6px 24px rgba(0,0,0,0.13)" : "none"
      }}
      onMouseEnter={() => { setHovered(true); setMobileOpen(false); }}
      onMouseLeave={() => { setHovered(false); setBtnHovered(false); }}
    >
      {/* Discount badge */}
      {discount && (
        <div className="absolute top-2.5 left-2.5 z-10 bg-red-600 text-white text-[11px] font-bold px-2 py-[2px] rounded-sm leading-tight">
          {discount}
        </div>
      )}

      {/* Compare icon */}
      <div
      onClick={(e)=>handleAddCompare(e)}
        className="absolute top-2.5 right-2.5 z-10 w-7 h-7 bg-white rounded-full shadow flex items-center justify-center text-gray-500 hover:text-red-600 cursor-pointer"
        style={{
          opacity: hovered ? 1 : 0,
          transform: hovered ? "scale(1)" : "scale(0.6)",
          transition: "opacity 0.2s ease, transform 0.2s ease",
          pointerEvents: hovered ? "auto" : "none"
        }}
      >
        <CompareIcon />
      </div>

      {/* Image */}
      <Link to={`/product/${slug || id}`} className="block relative overflow-hidden bg-[#f0f3f8]">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-contain p-3"
          onError={(e) => e.target.src = 'https://via.placeholder.com/400x340?text=No+Image'}
          style={{
            transform: hovered ? "scale(1.03)" : "scale(1)",
            transition: "transform 0.4s ease"
          }}
        />
      </Link>

      {/* Info */}
      <div className="px-3 pt-2.5 pb-2 text-center">
        <Link to={`/product/${slug || id}`}>
          <h3 className="text-[13px] font-semibold text-gray-800 leading-snug mb-1 hover:text-red-600 transition-colors line-clamp-2">{name}</h3>
        </Link>
        <p className="text-[11px] text-gray-400 mb-1.5">{category}</p>
        <div className="flex items-center justify-center gap-2">
          {originalPrice && <span className="text-[11px] text-gray-400 line-through">Rs {Number(originalPrice).toLocaleString()}</span>}
          <span className="text-[13px] font-bold text-red-600">Rs {Number(salePrice || 0).toLocaleString()}</span>
        </div>
      </div>

      <div
        className="hidden md:block absolute bg-white left-0 right-0 bottom-0 overflow-hidden border-t border-gray-100"
        style={{
          maxHeight: hovered ? "160px" : "0px",
          opacity: hovered ? 1 : 0,
          transition: "max-height 0.35s cubic-bezier(0.4,0,0.2,1), opacity 0.25s ease"
        }}
      >
        <div className="px-4 pt-2.5 pb-2">
          <ul className="space-y-1.5">
            {bulletList.slice(0,2).map((b,i) => (
              <li key={i} className="flex items-start gap-2 text-[12px] text-gray-600">
                <span className="shrink-0 mt-[5px] w-[5px] h-[5px] rounded-full bg-gray-500" />
                {b}
              </li>
            ))}
          </ul>
          {bullets.length > 2 && (
            <div className="flex justify-center gap-1 mt-2">
              {[0,1,2].map(i => <span key={i} className="w-1.5 h-1.5 rounded-full bg-gray-300 inline-block"/>)}
            </div>
          )}
        </div>

        <div className="flex items-center border-t border-gray-100">
        <button
          onClick={(e) => handleAddWishlist(e, product)}
          className="w-10 h-10 flex items-center justify-center text-gray-500 hover:text-red-600 transition-colors border-r border-gray-100 shrink-0"
        >
          {isWishlisted ? (
            <svg width="17" height="17" viewBox="0 0 24 24" fill="red" stroke="red" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
            </svg>
          ) : (
            <HeartIcon />
          )}
        </button>
          <button
          onClick={(e)=>handleAddCart(e)}
            className="flex-1 h-10 flex items-center justify-center bg-red-600 hover:bg-red-700 text-white text-[11px] font-bold uppercase tracking-wide transition-colors"
            onMouseEnter={() => setBtnHovered(true)}
            onMouseLeave={() => setBtnHovered(false)}
          >
            {btnHovered ? <CartIcon /> : <span className="tracking-widest text-[10px] font-bold">SELECT OPTIONS</span>}
          </button>
         <button
        className="w-10 h-10 flex items-center justify-center text-gray-500 hover:text-red-600 transition-colors border-l border-gray-100 shrink-0"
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

      {/* Mobile Cart Button */}
      <button
        className="md:hidden absolute bottom-[52px] right-2 z-20 w-8 h-8 bg-white border border-gray-200 rounded-full shadow-md flex items-center justify-center text-gray-600 hover:text-red-600 active:scale-95 transition-all"
        style={{
          opacity: mobileOpen ? 0 : 1,
          transform: mobileOpen ? "scale(0)" : "scale(1)",
          pointerEvents: mobileOpen ? "none" : "auto",
          bottom: "calc(52px + 8px)"
        }}
        onClick={e => { e.preventDefault(); setMobileOpen(true);  handleAddCart(e)}}
      >
        <CartSolidIcon />
      </button>

      {/* mobilee Add-to-Cart bar */}
      <div
        className="md:hidden overflow-hidden border-t border-gray-100"
        style={{
          maxHeight: mobileOpen ? "52px" : "0px",
          opacity: mobileOpen ? 1 : 0,
          transition: "max-height 0.3s ease, opacity 0.25s ease"
        }}
      >
        <div className="flex items-center h-[52px]">
        <button
          onClick={(e) => handleAddWishlist(e, product)}
          className="w-10 h-10 flex items-center justify-center text-gray-500 hover:text-red-600 transition-colors border-r border-gray-100 shrink-0"
        >
          {isWishlisted ? (
            <svg width="17" height="17" viewBox="0 0 24 24" fill="red" stroke="red" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
            </svg>
          ) : (
            <HeartIcon />
          )}
        </button>
          <button onClick={(e)=>handleAddCart(e)} className="flex-1 h-full flex items-center justify-center gap-2 bg-red-600 active:bg-red-700 text-white text-[11px] font-bold uppercase tracking-wide">

            <span>Add to Cart</span>
          </button>
         <button
        className="w-10 h-10 flex items-center justify-center text-gray-500 hover:text-red-600 transition-colors border-l border-gray-100 shrink-0"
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
      
    </div>
      {quickViewOpen && (
        <QuickViewModal
          product={product}
          onClose={() => setQuickViewOpen(false)}
          onAddToCart={(prod, qty) => {
            addItem({
              id: prod.id || prod.slug,
              name: prod.name,
              image: prod.image,
              price: prod.salePrice ?? prod.price ?? 0
            }, qty);
            setQuickViewOpen(false); 
          }}
        />
      )}
</>
  );
}