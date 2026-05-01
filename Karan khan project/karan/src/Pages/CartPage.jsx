
import { useEffect } from "react";
import { useCart } from "../Context/CartContext";
import CartItem from "../Components/Cart/CartItem";
import CartTableHeader from "../Components/Cart/CartTableHead";
import CartTotals from "../Components/Cart/CartTotals";
import CouponForm from "../Components/Cart/CouponForm";
import CartHero from "../Components/Cart/CartHero";

function CheckCircleSvg() {
  return (
    <svg
      viewBox="0 0 24 24"
      width={20}
      height={20}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      className="shrink-0"
    >
      <circle cx="12" cy="12" r="10" />
      <polyline points="9 12 11 14 15 10" />
    </svg>
  );
}

function CartInner() {
  const { items, addItem } = useCart();

  useEffect(() => {
    if (items.length === 0) {
      addItem({
        id: "dummy1",
        name: "Dummy Product A",
        image: "/product.jpeg",
        price: 1200,
        salePrice: 1200,
      });

      addItem({
        id: "dummy2",
        name: "Dummy Product B",
        image: "/product.jpeg",
        price: 850,
        salePrice: 850,
      });
    }
  }, []);

  return (
    <div className="w-full min-h-screen overflow-x-hidden bg-white">

      {/* hero */}
      <CartHero />

      {/* noticee */}
      <div className="max-w-[1200px] mx-auto px-4 mt-8">
        <div className="flex items-center gap-3 bg-green-600 text-white text-sm px-4 py-3 rounded">
          <CheckCircleSvg />
          <span>Customer matched zone "Delivery Charges"</span>
        </div>
      </div>

     {/* mian layout */}
      <div className="max-w-[1200px] mx-auto px-4 mt-8 grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-8">

        {/* left side  */}
        <div className="space-y-4">

          <CartTableHeader />

          {items.length === 0 ? (
            <div className="text-center text-gray-500 py-10">
              Your cart is empty.
            </div>
          ) : (
            items.map((item) => (
              <CartItem key={item.id} item={item} />
            ))
          )}

          <CouponForm />

        </div>

        {/* right side  */}
        <div className="lg:sticky lg:top-28 h-fit">
          <CartTotals />
        </div>

      </div>

    </div>
  );
}

export default CartInner;