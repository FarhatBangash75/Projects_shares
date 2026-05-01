import { useState } from "react";
import Logo from "./Logo";
import { Link } from "react-router-dom";
import { useCart } from "../../Context/CartContext";

const Icon = ({ children, size = 18, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size}
    viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    {children}
  </svg>
);

//icons
const TruckIcon   = () => <Icon size={36} className="text-white"><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></Icon>;
const ReturnIcon  = () => <Icon size={36} className="text-white"><polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 .49-3"/></Icon>;
const PhoneIcon   = () => <Icon size={36} className="text-white"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.39 2 2 0 0 1 3.6 1.21h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.81a16 16 0 0 0 6.09 6.09l.97-.97a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></Icon>;
const ShieldIcon  = () => <Icon size={36} className="text-white"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/></Icon>;
const ChevronIcon = ({ open }) => (
  <Icon size={16} className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`}>
    <polyline points="6 9 12 15 18 9"/>
  </Icon>
);

// Bottom nav icons
const ShopIcon     = () => <Icon size={22}><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></Icon>;
const WishlistIcon = () => <Icon size={22}><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></Icon>;
const CartNavIcon  = () => <Icon size={22}><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></Icon>;
const AccountIcon  = () => <Icon size={22}><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></Icon>;

const FEATURES = [
  { icon: <TruckIcon />,  title: "FREE SHIPPING",    desc: "Enjoy free shipping on all orders, delivering convenience to your doorstep." },
  { icon: <ReturnIcon />, title: "FREE RETURNS",     desc: "Hassle-free returns—shop with confidence and peace of mind." },
  { icon: <PhoneIcon />,  title: "SUPPORT 24/7",     desc: "We're here for you anytime, anywhere—support you can rely on." },
  { icon: <ShieldIcon />, title: "100% SAFE & SECURE", desc: "Shop safely with our secure and encrypted payment options." },
];

const CATEGORIES = [
  { name: "Apparel",    to: "/category/apparel" },
  { name: "Footwear",   to: "/category/footwear" },
  { name: "Mufflers",   to: "/category/mufflers" },
  { name: "Shawls",     to: "/category/shawls" },
  { name: "Waistcoats", to: "/category/waistcoats" },
  { name: "Wallets",    to: "/category/wallets" },
];

const QUICK_LINKS = [
  { name: "Privacy Policy",    to: "#" },
  { name: "Returns",           to: "#" },
  { name: "Terms & Conditions",to: "#" },
  { name: "Contact Us",        to: "/contact" },
  { name: "About Us",          to: "/about" },
  { name: "Blog",              to: "/blog" },
];

const BOTTOM_NAV = [
  { label: "Shop",       to: "/shop",     icon: <ShopIcon /> },
  { label: "Wishlist",   to: "/wishlist", icon: <WishlistIcon /> },
  { label: "Cart",      icon: <CartNavIcon />, badge: 0 },
  { label: "My account", to: "/login",  icon: <AccountIcon /> },
];

function AccordionSection({ title, children }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-gray-200">
      <button
        onClick={() => setOpen((p) => !p)}
        className="w-full flex items-center justify-between px-4 py-4 text-sm font-bold uppercase tracking-widest text-gray-800"
      >
        {title}
        <ChevronIcon open={open} />
      </button>
      <div
        className={`overflow-hidden transition-all duration-300 ${open ? "max-h-96" : "max-h-0"}`}
      >
        <div className="px-4 pb-4 space-y-3">
          {children}
        </div>
      </div>
    </div>
  );
}

export default function Footer() {


    const {openCart,count} = useCart()

  return (
    <footer className="mt-auto">
      <div className="bg-[#555555]">
        <div className="hidden md:grid max-w-[1400px] mx-auto grid-cols-4">
          {FEATURES.map((f, i) => (
            <div
              key={f.title}
              className={`flex items-start gap-4 px-6 py-8
                ${i < 3 ? "border-r border-gray-500/50" : ""}`}
            >
              <div className="shrink-0 opacity-90 mt-0.5">{f.icon}</div>
              <div>
                <h3 className="text-white font-bold text-sm tracking-wide mb-1">{f.title}</h3>
                <p className="text-gray-300 text-xs leading-relaxed">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
           {/* mobile */}
         <div className="md:hidden divide-y divide-gray-500/50">
          {FEATURES.map((f) => (
            <div key={f.title} className="flex items-start gap-4 px-5 py-5">
              <div className="shrink-0 opacity-90 mt-0.5">{f.icon}</div>
              <div>
                <h3 className="text-white font-bold text-sm tracking-wide mb-1">{f.title}</h3>
                <p className="text-gray-300 text-xs leading-relaxed">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
        {/* desktop */}
      <div className="hidden md:block bg-white border-t border-gray-200">
        <div className="max-w-[1400px] mx-auto px-6 py-12">
          <div className="flex gap-10">
            {/* Brand */}
            <div className="flex-1">
              <Logo />
              <p className="mt-4 text-sm text-gray-500 leading-relaxed max-w-xs">
                Premium quality fashion products crafted with elegance and tradition.
                Walk different. Walk confident.
              </p>
            </div>

            {/* Categories */}
            <div className="w-44">
              <h4 className="text-xs font-bold uppercase tracking-[0.15em] text-gray-800 mb-5 border-b border-gray-200 pb-2">
                CATEGORIES
              </h4>
              <ul className="space-y-3">
                {CATEGORIES.map(({ name, to }) => (
                  <li key={name}>
                    <Link to={to} className="text-sm text-gray-500 hover:text-red-600 transition-colors">
                      {name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Quick Links */}
            <div className="w-44">
              <h4 className="text-xs font-bold uppercase tracking-[0.15em] text-gray-800 mb-5 border-b border-gray-200 pb-2">
                QUICK LINKS
              </h4>
              <ul className="space-y-3">
                {QUICK_LINKS.map(({ name, to }) => (
                  <li key={name}>
                    <Link to={to} className="text-sm text-gray-500 hover:text-red-600 transition-colors">
                      {name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

          {/* mobile footer */}
      <div className="md:hidden bg-white border-t border-gray-200">
        <AccordionSection title="Categories">
          {CATEGORIES.map(({ name, to }) => (
            <Link key={name} to={to}
              className="block text-sm text-gray-500 hover:text-red-600 transition-colors py-0.5">
              {name}
            </Link>
          ))}
        </AccordionSection>

        <AccordionSection title="Quick Links">
          {QUICK_LINKS.map(({ name, to }) => (
            <Link key={name} to={to}
              className="block text-sm text-gray-500 hover:text-red-600 transition-colors py-0.5">
              {name}
            </Link>
          ))}
        </AccordionSection>
      </div>

      {/* copy right */}
      <div className="bg-white border-t border-gray-200 py-4 px-6">
        <div className="max-w-[1400px] mx-auto">
          <p className="text-xs text-gray-500 text-center md:text-left">
            Copyright © 2025 K. by Karan Khan
          </p>
        </div>
      </div>
       {/* mobile naviagtion */}
       <div className="md:hidden fixed bottom-0 left-0 right-0 z-[150] bg-white border-t border-gray-200 shadow-[0_-2px_10px_rgba(0,0,0,0.08)]">
        <div className="grid grid-cols-4">
          {BOTTOM_NAV.map(({ label, to, icon }) => (
            <Link
              key={label}
              to={to || "#"}
              onClick={(e)=>{
               if(label=="Cart"){
                 e.preventDefault();
                  openCart(); 
               } 
              }}
              className="flex flex-col items-center justify-center py-2 gap-1 text-gray-500 hover:text-red-600 transition-colors relative"
            >
            <span className="relative">
              {icon}
              {label === "Cart" && count > 0 && ( 
                <span className="absolute -top-1.5 -right-1.5 bg-red-600 text-white text-[8px] w-[14px] h-[14px] rounded-full flex items-center justify-center font-bold">
                  {count}
                </span>
              )}
            </span>
              <span className="text-[10px] font-medium leading-none">{label}</span>
            </Link>
          ))}
        </div>
      </div>

      <div className="md:hidden h-[60px]" />
    </footer>
  );
}
