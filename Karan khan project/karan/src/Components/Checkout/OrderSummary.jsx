import { useState } from "react";
import { useCart } from "../../Context/CartContext";

const SHIPPING = 250;

const PAYMENT_METHODS = [
  {
    id: "bank",
    label: "Direct Bank Transfer",
    description:
      "Make your payment directly into our bank account and send us a screenshot on WhatsApp 03364494752\nBank Details:\nUBL\nKaran Khan\nPK04UNIL0109000310021544",
  },
  {
    id: "easypaisa",
    label: "EasyPaisa",
    description: null,
  },
];

export default function OrderSummary({ onPlaceOrder, saving = false }) {
  const { items, subtotal } = useCart();
  const total = subtotal + SHIPPING;

  const [payment, setPayment] = useState("bank");
  const [agreed, setAgreed] = useState(false);

  return (
    <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-6 md:p-8">

      {/* Heading */}
      <h2 className="text-xl font-bold text-gray-900 mb-6">
        YOUR ORDER
      </h2>

      {/* Product summary */}
      <div className="bg-white rounded-lg p-5 space-y-4">

        {/* Header */}
        <div className="flex justify-between text-xs font-semibold tracking-wider text-gray-500 uppercase">
          <span>Product</span>
          <span>Subtotal</span>
        </div>

        {/* Products */}
        <div className="space-y-3">
          {items.map((item) => (
            <div
              key={item.id}
              className="flex justify-between items-start text-sm"
            >
              <span className="text-gray-700 leading-relaxed">
                {item.name}
                <span className="ml-1 font-semibold text-gray-900">
                  × {item.qty}
                </span>
              </span>

              <span className="font-medium text-gray-900 whitespace-nowrap">
                Rs {(item.price * item.qty).toLocaleString()}
              </span>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="border-t border-gray-200"></div>

        {/* Subtotal */}
        <div className="flex justify-between text-sm">
          <span className="text-gray-600 font-medium">
            Subtotal
          </span>
          <span className="font-semibold text-gray-900">
            Rs {subtotal.toLocaleString()}
          </span>
        </div>

        {/* Shipping */}
        <div className="flex justify-between text-sm">
          <span className="text-gray-600 font-medium">
            Shipping
          </span>

          <span className="text-gray-700">
            Flat rate:
            <span className="ml-1 font-semibold text-red-600">
              Rs {SHIPPING.toLocaleString()}
            </span>
          </span>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-200"></div>

        {/* Total */}
        <div className="flex justify-between items-center pt-1">
          <span className="text-base font-semibold text-gray-900">
            Total
          </span>

          <span className="text-2xl font-bold text-red-600">
            Rs {total.toLocaleString()}
          </span>
        </div>

      </div>

      {/* Payment methods */}
      <div className="mt-6 space-y-4">

        {PAYMENT_METHODS.map((m) => (
          <div
            key={m.id}
            className={`border rounded-md p-4 transition ${
              payment === m.id
                ? "border-red-500 bg-red-50"
                : "border-gray-200"
            }`}
          >

            <label className="flex items-center gap-3 cursor-pointer">

              <input
                type="radio"
                name="payment"
                value={m.id}
                checked={payment === m.id}
                onChange={() => setPayment(m.id)}
                className="w-4 h-4 accent-red-600"
              />

              <span className="font-medium text-gray-900">
                {m.label}
              </span>
            </label>

            {payment === m.id && m.description && (
              <div className="mt-3 text-sm text-gray-600 leading-relaxed">
                {m.description.split("\n").map((line, i) => (
                  <p key={i}>{line}</p>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Privacy */}
      <p className="text-sm text-gray-600 mt-6 leading-relaxed">
        Your personal data will be used to process your order and support your
        experience throughout this website as described in our{" "}
        <a
          href="#"
          className="text-gray-900 font-medium underline hover:text-red-600"
        >
          privacy policy
        </a>.
      </p>

      {/* Terms */}
      <div className="flex items-start gap-3 mt-4">
        <input
          type="checkbox"
          id="terms"
          checked={agreed}
          onChange={(e) => setAgreed(e.target.checked)}
          className="mt-1 w-4 h-4 accent-red-600"
        />

        <label htmlFor="terms" className="text-sm text-gray-700 leading-relaxed">
          I have read and agree to the website{" "}
          <a
            href="#"
            className="font-medium underline hover:text-red-600"
          >
            terms and conditions
          </a>
          <span className="text-red-600"> *</span>
        </label>
      </div>

      {/* Place order button */}
      <button
        onClick={onPlaceOrder}
        disabled={!agreed}
        className={`w-full mt-6 py-4 text-sm font-semibold tracking-widest uppercase transition rounded-md
        ${
          agreed
            ? "bg-red-600 text-white hover:bg-red-700"
            : "bg-red-400 text-white cursor-not-allowed"
        }`}
      >
        PLACE ORDER
      </button>

    </div>
  );
}