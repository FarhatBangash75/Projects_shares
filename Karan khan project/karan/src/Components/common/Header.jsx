import { useState, useEffect, useRef } from "react";
import { Link, NavLink, useNavigate, useLocation } from "react-router-dom";
import { useCart } from "../../Context/CartContext";
import { useWishlist } from "../../Context/WishListContext";
import { useCompare } from "../../Context/CompareContext";
import Logo from "./Logo";

const Badge = ({ count = 0 }) => (
  <span className="absolute -top-2 -right-2 bg-[#c41e3a] text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-white">
    {count}
  </span>
);

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const { count: cartCount, total } = useCart();
  const { count: wishlistCount } = useWishlist();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`fixed w-full top-0 z-50 transition-all duration-300 ${isScrolled ? "bg-white/90 backdrop-blur-md shadow-sm py-2" : "bg-white py-4"}`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        
        {/* Brand Logo */}
        <div className="flex-shrink-0 scale-90 md:scale-100">
          <Logo />
        </div>

        {/* Professional Navigation */}
        <nav className="hidden lg:flex items-center gap-8">
          {["Home", "Shop", "Blog", "About", "Contact"].map((label) => (
            <NavLink
              key={label}
              to={label === "Home" ? "/" : `/${label.toLowerCase()}`}
              className={({ isActive }) => `
                relative text-[15px] font-medium tracking-wide transition-colors
                ${isActive ? "text-[#c41e3a]" : "text-gray-600 hover:text-black"}
                after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-[2px] 
                after:bg-[#c41e3a] after:transition-all hover:after:w-full
                ${isActive ? "after:w-full" : ""}
              `}
            >
              {label}
            </NavLink>
          ))}
        </nav>

        {/* Action Icons */}
        <div className="flex items-center gap-5">
          <button onClick={() => navigate("/wishlist")} className="relative p-2 hover:bg-gray-50 rounded-full transition-colors">
            <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
            <Badge count={wishlistCount} />
          </button>

          <button onClick={() => navigate("/cart")} className="group flex items-center gap-3 p-2 bg-gray-50 hover:bg-gray-100 rounded-full pr-4 transition-all">
            <div className="relative">
              <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>
              <Badge count={cartCount} />
            </div>
            <span className="hidden sm:block text-sm font-bold text-gray-800">Rs {total.toLocaleString()}</span>
          </button>
        </div>
      </div>
    </header>
  );
}