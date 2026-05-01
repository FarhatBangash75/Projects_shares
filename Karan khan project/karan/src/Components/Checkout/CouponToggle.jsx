import { useState } from "react";

export default function CouponToggle() {
  const [open, setOpen] = useState(false);
  const [code, setCode] = useState("");

  return (
    <div className="ct2-root">
      <p className="ct2-text">
        Have a coupon?{" "}
        <button className="ct2-link" onClick={() => setOpen((o) => !o)}>
          Click here to enter your code
        </button>
      </p>

      {open && (
        <div className="ct2-panel">
          <p className="ct2-panel-text">If you have a coupon code, please apply it below.</p>
          <div className="ct2-panel-row">
            <input
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="Coupon code"
              className="ct2-input"
            />
            <button className="ct2-apply">APPLY COUPON</button>
          </div>
        </div>
      )}

      <style>{`
        .ct2-root {
          font-family: Arial, Helvetica, sans-serif;
          margin-bottom: 16px;
        }
        .ct2-text {
          font-size: 14px;
          color: #555;
          margin: 0;
        }
        .ct2-link {
          background: none;
          border: none;
          cursor: pointer;
          color: #c41e3a;
          font-size: 14px;
          font-weight: 500;
          text-decoration: underline;
          padding: 0;
          font-family: Arial, Helvetica, sans-serif;
          transition: opacity 0.15s;
        }
        .ct2-link:hover { opacity: 0.75; }

        /* Reveal panel */
        .ct2-panel {
          border: 1px solid #ddd;
          padding: 16px 18px;
          margin-top: 14px;
          background: #fafafa;
        }
        .ct2-panel-text {
          font-size: 13.5px;
          color: #666;
          margin: 0 0 12px;
        }
        .ct2-panel-row {
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
        }
        .ct2-input {
          border: 1px solid #ccc;
          padding: 10px 13px;
          font-size: 13.5px;
          color: #444;
          outline: none;
          width: 200px;
          font-family: Arial, Helvetica, sans-serif;
          transition: border-color 0.15s;
          box-sizing: border-box;
        }
        .ct2-input:focus { border-color: #999; }
        .ct2-apply {
          background: #c41e3a;
          color: #fff;
          border: none;
          cursor: pointer;
          padding: 10px 20px;
          font-size: 13px;
          font-weight: 700;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          font-family: Arial, Helvetica, sans-serif;
          transition: background 0.15s;
        }
        .ct2-apply:hover { background: #a0182f; }
      `}</style>
    </div>
  );
}
