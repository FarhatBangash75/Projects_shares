import { useState } from "react";
import { Link } from "react-router-dom";
import Hero from "../Components/Auth/Hero";

const fmt = (n) => "Rs " + Number(n).toLocaleString("en-PK");

const INITIAL_PRODUCTS = [
  {
    id: 1,
    name: "Black Peshawari Chappal – Handcrafted Elegance for Men",
    category: "Footwear",
    originalPrice: 7000,
    salePrice: 6300,
    image: "/product.jpeg",
    bullets: [
      "Genuine handcrafted leather upper",
      "Traditional Peshawari design",
      "Durable rubber sole",
    ],
  },
  {
    id: 2,
    name: "Classic Brown Leather Slide – Premium Comfort",
    category: "Footwear",
    originalPrice: 5000,
    salePrice: 4500,
    image: "/download.jpeg",
    bullets: [
      "Premium brown leather",
      "Soft cushioned footbed",
      "Modern minimal design",
    ],
  },
  {
    id: 3,
    name: "Classic Brown Leather Slingback Chappal",
    category: "Footwear",
    originalPrice: 7000,
    salePrice: 6300,
    image: "/shoes.jpg",
    bullets: [
      "Elegant buckle strap",
      "Full grain leather",
      "Hand stitched",
    ],
  }
];

const XIcon = () => (
  <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
    <path
      fillRule="evenodd"
      d="M4.293 4.293a1 1 0 011.414 0L10 8.586
      l4.293-4.293a1 1 0 111.414 1.414L11.414 10
      l4.293 4.293a1 1 0 01-1.414 1.414L10
      11.414l-4.293 4.293a1 1 0 01-1.414-1.414
      L8.586 10 4.293 5.707a1 1 0 010-1.414z"
      clipRule="evenodd"
    />
  </svg>
);

//compare empty
const EmptyCompareList = () => (
  <div className="flex flex-col items-center justify-center py-24 text-center">

    <svg
      viewBox="0 0 24 24"
      className="w-24 h-24 text-gray-300 mb-6"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
    >
      <polyline points="23 4 23 10 17 10"/>
      <polyline points="1 20 1 14 7 14"/>
      <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/>
    </svg>

    <h2 className="text-2xl font-bold mb-2">
      No products to compare
    </h2>

    <p className="text-gray-500 mb-6">
      Add products from shop to compare them here.
    </p>

    <Link
      to="/shop"
      className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 text-xs font-bold uppercase tracking-widest"
    >
      Go To Shop
    </Link>

  </div>
);

import { useCart } from "../Context/CartContext";
import { useCompare } from "../Context/CompareContext";

const ComparePage = () => {

const { items: products, removeCompare } = useCompare();

 const {addItem} = useCart()

  const handleRemove = (id) => {
    removeCompare(prev => prev.filter(p => p.id !== id));
  };

const handleAddCart = (e,p)=>{
   e.preventDefault()
  //  e.stopProgation()
   if(!p) return
   addItem(p)      
}

  return (
    <div className="min-h-screen bg-white">

      <Hero title="Compare Products" breadcrumb="Compare" />

      <div className="px-4 sm:px-8 md:px-14 py-12">

        {products.length === 0 ? (

          <EmptyCompareList />

        ) : (

          <div className="overflow-x-auto">

            <table className="min-w-full border border-gray-200">

              <tbody>

                {/* PRODUCT */}
                <tr className="border-b bg-gray-50">
                  <td className="p-6 font-semibold text-gray-700 w-[220px]">
                    Product
                  </td>

                  {products.map((p) => (
                    <td key={p.id} className="p-6 text-center relative">

                      <button
                        onClick={() => handleRemove(p.id)}
                        className="absolute top-3 right-3 text-gray-400 hover:text-red-600"
                      >
                        <XIcon />
                      </button>

                      <div className="flex flex-col items-center">

                        <img
                          src={p.image}
                          alt={p.name}
                          className="h-[140px] object-contain mb-4"
                        />

                        <h3 className="text-sm font-semibold text-gray-800 leading-snug">
                          {p.name}
                        </h3>

                      </div>

                    </td>
                  ))}
                </tr>

                {/* CATEGORY */}
                <tr className="border-b">
                  <td className="p-6 font-semibold text-gray-700">
                    Category
                  </td>

                  {products.map((p) => (
                    <td key={p.id} className="p-6 text-center text-gray-600">
                      {p.category}
                    </td>
                  ))}
                </tr>

                {/* PRICE */}
                <tr className="border-b bg-gray-50">
                  <td className="p-6 font-semibold text-gray-700">
                    Price
                  </td>

                  {products.map((p) => (
                    <td key={p.id} className="p-6 text-center">

                      <div className="flex flex-col items-center">

                        <span className="text-gray-400 line-through text-sm">
                          {fmt(p.originalPrice)}
                        </span>

                        <span className="text-red-600 font-bold text-lg">
                          {fmt(p.salePrice)}
                        </span>

                      </div>

                    </td>
                  ))}
                </tr>

                {/* FEATURES */}
                <tr className="border-b">
                  <td className="p-6 font-semibold text-gray-700">
                    Features
                  </td>

                  {products.map((p) => (
                    <td key={p.id} className="p-6">

                      <ul className="space-y-2 text-gray-600 text-sm">

                        {p.bullets.map((b, i) => (
                          <li key={i} className="flex gap-2">
                            <span className="text-green-600">✓</span>
                            {b}
                          </li>
                        ))}

                      </ul>

                    </td>
                  ))}
                </tr>

                {/* ACTION */}
                <tr>
                  <td className="p-6 font-semibold text-gray-700">
                    Action
                  </td>

                  {products.map((p) => (
                    <td key={p.id} className="p-6 text-center">

                      <button onClick={(e)=>handleAddCart(e,p)} className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 text-xs font-bold uppercase tracking-widest">
                        Add To Cart
                      </button>

                    </td>
                  ))}
                </tr>

              </tbody>

            </table>

          </div>

        )}

      </div>
    </div>
  );
};

export default ComparePage;