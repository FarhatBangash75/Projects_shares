
import { useState } from "react";
import { Link } from "react-router-dom";
import Hero from "../Components/Auth/Hero";
import { ProductCard } from "../Components/home/ProductCard";

const fmt = (n) => "Rs " + Number(n).toLocaleString("en-PK");

const INITIAL_PRODUCTS = [
  {
    id: 1,
    name: "Black Peshawari Chappal – Handcrafted Elegance for Men",
    category: "Footwear",
    originalPrice: 7000,
    salePrice: 6300,
    discount: "-10%",
    image: "/product.jpeg",
    bullets: [
      "Genuine handcrafted leather upper.",
      "Traditional Peshawari design with modern finish.",
    ],
    slug: "black-peshawari-chappal",
  },
  {
    id: 2,
    name: "Classic Brown Leather Slide – Premium Comfort & Style",
    category: "Footwear",
    originalPrice: 5000,
    salePrice: 4500,
    discount: "-10%",
    image: "/download.jpeg",
    bullets: [
      "Premium brown leather dual-strap slide.",
      "Soft cushioned footbed for superior comfort.",
    ],
    slug: "classic-brown-leather-slide",
  },
  {
    id: 3,
    name: "Classic Brown Leather Slingback Chappals",
    category: "Footwear",
    originalPrice: 7000,
    salePrice: 6300,
    discount: "-10%",
    image: "/shoes.jpg",
    bullets: [
      "Elegant slingback strap with buckle detail.",
      "Full grain leather sole for durability.",
    ],
    slug: "classic-brown-slingback",
  },
    {
    id: 4,
    name: "Classic Brown Leather Slingback Chappals",
    category: "Footwear",
    originalPrice: 7000,
    salePrice: 6300,
    discount: "-10%",
    image: "/shoes.jpg",
    bullets: [
      "Elegant slingback strap with buckle detail.",
      "Full grain leather sole for durability.",
    ],
    slug: "classic-brown-slingback",
  },
    {
    id: 5,
    name: "Classic Brown Leather Slingback Chappals",
    category: "Footwear",
    originalPrice: 7000,
    salePrice: 6300,
    discount: "-10%",
    image: "/shoes.jpg",
    bullets: [
      "Elegant slingback strap with buckle detail.",
      "Full grain leather sole for durability.",
    ],
    slug: "classic-brown-slingback",
  },
    {
    id: 6,
    name: "Classic Brown Leather Slingback Chappals",
    category: "Footwear",
    originalPrice: 7000,
    salePrice: 6300,
    discount: "-10%",
    image: "/shoes.jpg",
    bullets: [
      "Elegant slingback strap with buckle detail.",
      "Full grain leather sole for durability.",
    ],
    slug: "classic-brown-slingback",
  },
];

const XIcon = () => (
  <svg viewBox="0 0 20 20" fill="currentColor" className="w-[10px] h-[10px]">
    <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd"/>
  </svg>
);

const HeartIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-[17px] h-[17px]">
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
  </svg>
);

const CartIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-[18px] h-[18px]">
    <circle cx="9" cy="21" r="1"/>
    <circle cx="20" cy="21" r="1"/>
    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
  </svg>
);

const SearchIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-[17px] h-[17px]">
    <circle cx="11" cy="11" r="8"/>
    <line x1="21" y1="21" x2="16.65" y2="16.65"/>
  </svg>
);

const CompareIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-[13px] h-[13px]">
    <polyline points="23 4 23 10 17 10"/>
    <polyline points="1 20 1 14 7 14"/>
    <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/>
  </svg>
);

const EmptyWishlist = () => (
  <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
    <svg
      viewBox="0 0 24 24" fill="none"
      stroke="#d1d5db" strokeWidth="1"
      strokeLinecap="round" strokeLinejoin="round"
      className="w-28 h-28 mb-7"
    >
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
    </svg>
    <h2 className="text-[22px] font-bold text-gray-900 mb-3">
      This wishlist is empty.
    </h2>
    <p className="text-[13px] text-gray-500 leading-relaxed max-w-[360px] mb-7">
      You don't have any products in the wishlist yet. You will find a lot of
      interesting products on our "Shop" page.
    </p>
    <Link
      to="/shop"
      className="bg-red-700 hover:bg-red-800 active:bg-red-900 text-white
        text-[11px] font-bold uppercase tracking-widest px-6 py-[10px]
        rounded-sm transition-colors duration-150"
    >
      Return to Shop
    </Link>
  </div>
);

import { useWishlist } from "../Context/WishListContext";

const WishlistPage = () => {

  const { items, removeWishlist } = useWishlist();
  const products = items;

  const [checked, setChecked] = useState([]);

  const handleRemove = (id) => {
    removeWishlist(id);
    setChecked((prev) => prev.filter((c) => c !== id));
  };

  const handleCheck = (id) =>
    setChecked((prev) =>
      prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id]
    );

  return (
    <div className="min-h-screen bg-white font-sans antialiased">
      <Hero title="Wishlist" breadcrumb="Wishlist" />

      <div className="px-4 sm:px-8 md:px-14 py-10">
        {products.length === 0 ? (
          <EmptyWishlist />
        ) : (
          <>
            <h2 className="text-[12.5px] font-extrabold uppercase tracking-[0.2em] text-gray-800 mb-5">
              Your Products Wishlist
            </h2>
            <div
              className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-10"
              style={{ overflow: "visible" }}
            >
              {products.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  checked={checked.includes(product.id)}
                  onCheck={handleCheck}
                  onRemove={handleRemove}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default WishlistPage;
