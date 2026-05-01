import { useState } from "react";

export default function CouponForm() {
  const [coupon, setCoupon] = useState("");

  return (
    <>
      {/* desktop show layout */}
      <div className="cf-desktop">
        <input
          type="text"
          value={coupon}
          onChange={(e) => setCoupon(e.target.value)}
          placeholder="Coupon code"
          className="cf-input"
        />
        <button className="cf-apply-btn">APPLY COUPON</button>
        <button className="cf-update-btn">UPDATE CART</button>
      </div>

      {/* mobile screen layout */}
      <div className="cf-mobile">
        <button className="cf-update-mobile">UPDATE CART</button>
        <div className="cf-mobile-coupon">
          <input
            type="text"
            value={coupon}
            onChange={(e) => setCoupon(e.target.value)}
            placeholder="Coupon code"
            className="cf-input-mobile"
          />
          <button className="cf-apply-mobile">APPLY COUPON</button>
        </div>
      </div>

      <style>{`
        /* Desktop */
        .cf-desktop {
          display: none;
          align-items: center;
          gap: 10px;
          margin-top: 22px;
          flex-wrap: wrap;
        }
        @media (min-width: 768px) {
          .cf-desktop { display: flex; }
        }

        .cf-input {
          border: 1px solid #ccc;
          padding: 10px 14px;
          font-size: 13px;
          color: #555;
          outline: none;
          width: 220px;
          font-family: Arial, Helvetica, sans-serif;
        }
        .cf-input::placeholder { color: #bbb; }
        .cf-input:focus { border-color: #999; }

        .cf-apply-btn {
          background: #c41e3a;
          color: #fff;
          border: none;
          cursor: pointer;
          padding: 10px 20px;
          font-size: 13px;
          font-weight: 700;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          transition: background 0.15s;
          font-family: Arial, Helvetica, sans-serif;
        }
        .cf-apply-btn:hover { background: #a0182f; }

        .cf-update-btn {
          background: #fff;
          color: #666;
          border: 1px solid #ccc;
          cursor: pointer;
          padding: 10px 20px;
          font-size: 13px;
          font-weight: 600;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          margin-left: auto;
          transition: border-color 0.15s, color 0.15s;
          font-family: Arial, Helvetica, sans-serif;
        }
        .cf-update-btn:hover { border-color: #999; color: #333; }

        /* Mobile */
        .cf-mobile {
          display: block;
          margin-top: 8px;
          font-family: Arial, Helvetica, sans-serif;
        }
        .cf-update-mobile {
          display: block;
          width: 100%;
          background: #fff;
          color: #666;
          border: 1px solid #ccc;
          cursor: pointer;
          padding: 10px;
          font-size: 13px;
          font-weight: 600;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          text-align: center;
          margin-bottom: 16px;
          font-family: Arial, Helvetica, sans-serif;
        }
        .cf-mobile-coupon {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .cf-input-mobile {
          border: 1px solid #ccc;
          padding: 10px 14px;
          font-size: 13px;
          color: #555;
          outline: none;
          width: 100%;
          box-sizing: border-box;
          font-family: Arial, Helvetica, sans-serif;
        }
        .cf-input-mobile::placeholder { color: #bbb; }
        .cf-apply-mobile {
          background: #c41e3a;
          color: #fff;
          border: none;
          cursor: pointer;
          padding: 11px 0;
          font-size: 13px;
          font-weight: 700;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          width: 100%;
          transition: background 0.15s;
          font-family: Arial, Helvetica, sans-serif;
        }
        .cf-apply-mobile:hover { background: #a0182f; }

        @media (min-width: 768px) {
          .cf-mobile {
            display: none;
          }
        }
      `}</style>
    </>
  );
}