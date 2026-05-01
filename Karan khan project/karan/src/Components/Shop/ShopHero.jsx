
import { useState } from "react";

const CATEGORIES = [
  "UNCATEGORIZED",
  "APPAREL",
  "FOOTWEAR",
  "MUFFLERS",
  "SHAWLS",
  "WAISTCOATS",
  "WALLETS",
];

export default function ShopHero({ activeCategory=[], setActiveCategory , title="Shop" }) {
  const [catOpen, setCatOpen] = useState(false);

  

  return (
    <div className="shop-hero-root">
      <div
        className="shop-hero-desktop relative overflow-hidden"
        style={{
          minHeight: "230px",
          background: "linear-gradient(to right, #1a1a1a 0%, #2b2b2b 50%, #1a1a1a 100%)",
        }}
      >
        {/* Dark vignette edges */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse at 0% 50%, rgba(10,10,10,0.7) 0%, transparent 45%), radial-gradient(ellipse at 100% 50%, rgba(10,10,10,0.7) 0%, transparent 45%)",
          }}
        />

        {/* Smoke ribbon SVG */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1440 230"
          preserveAspectRatio="xMidYMid slice"
        >
          <path
            d="M-200,195 C100,110 300,230 600,155 C850,85 1050,210 1350,130 C1430,105 1480,135 1640,115"
            fill="none"
            stroke="rgba(255,255,255,0.06)"
            strokeWidth="70"
          />
          <path
            d="M-200,165 C120,75 340,205 650,128 C900,58 1100,188 1380,112 C1420,98 1460,118 1640,100"
            fill="none"
            stroke="rgba(255,255,255,0.055)"
            strokeWidth="40"
          />
          <path
            d="M-200,135 C150,50 380,175 690,102 C930,38 1120,162 1400,90 C1430,80 1460,100 1640,84"
            fill="none"
            stroke="rgba(255,255,255,0.04)"
            strokeWidth="22"
          />
          <path
            d="M-200,108 C180,30 420,148 720,80 C950,22 1140,140 1415,68 C1438,62 1462,80 1640,66"
            fill="none"
            stroke="rgba(255,255,255,0.03)"
            strokeWidth="10"
          />
          <path
            d="M-200,182 C130,100 360,215 660,142 C900,75 1100,198 1370,120 C1415,104 1450,126 1640,108"
            fill="none"
            stroke="rgba(185,28,28,0.3)"
            strokeWidth="3.5"
          />
          <path
            d="M-200,158 C150,78 390,188 685,118 C912,55 1108,172 1376,98 C1418,84 1452,104 1640,88"
            fill="none"
            stroke="rgba(185,28,28,0.15)"
            strokeWidth="1.5"
          />
        </svg>

        <div className="shop-hero-inner relative text-center ">
          <h1 className="shop-hero-title" style={{fontSize:"65px",marginTop:"70px"}} >{title}</h1>
          <nav className="shop-hero-cats">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={
                  "shop-hero-cat-btn" + (activeCategory === cat ? " active" : "")
                }
              >
                {cat}
              </button>
            ))}
          </nav>
        </div>
      </div>
      <div className="shop-hero-mobile">
      </div>

    <style>{`
      .shop-hero-root {
        font-family: Arial, Helvetica, sans-serif;
      }
      .shop-hero-wave {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
      }

      .shop-hero-desktop {
        display: none;
        position: relative;
        background: #1a1a1a;
        overflow: hidden;
      }
      @media (min-width: 768px) {
        .shop-hero-desktop { display: block; }
      }
      .shop-hero-inner {
        position: relative;
        text-align: center;
        padding: 60px 24px 56px;
      }
      .shop-hero-title {
        color: #ffffff;
        font-size: 74px;
        font-weight: 900;
        letter-spacing: -1px;
        margin: 0 0 28px;
        line-height: 1;
      }
      .shop-hero-cats {
        display: flex;
        align-items: center;
        justify-content: center;
        flex-wrap: wrap;
        gap: 0 36px;
      }
      .shop-hero-cat-btn {
        background: none;
        border: none;
        cursor: pointer;
        color: #aaaaaa;
        font-size: 12.5px;
        font-weight: 600;
        letter-spacing: 0.14em;
        text-transform: uppercase;
        padding: 4px 0;
        border-bottom: 2px solid transparent;
        transition: color 0.15s, border-color 0.15s;
      }
      .shop-hero-cat-btn:hover {
        color: #ffffff;
      }
      .shop-hero-cat-btn.active {
        color: #ffffff;
        border-bottom-color: #ffffff;
      }

      .shop-hero-mobile {
        display: block;
        position: relative;
        background: #1a1a1a;
        overflow: hidden;
      }
      @media (min-width: 768px) {
        .shop-hero-mobile { display: none; }
      }
      .shop-hero-mobile-inner {
        position: relative;
        text-align: center;
        padding: 28px 16px 16px;
      }
      .shop-hero-title-mobile {
        color: #ffffff;
        font-size: 38px;
        font-weight: 900;
        letter-spacing: -0.5px;
        margin: 0 0 12px;
        line-height: 1;
      }
      .shop-hero-cat-toggle {
        background: none;
        border: none;
        cursor: pointer;
        color: #cccccc;
        font-size: 13px;
        font-weight: 500;
        display: inline-flex;
        align-items: center;
        gap: 5px;
        padding-bottom: 8px;
      }
      .shop-hero-mobile-cats {
        position: relative;
        z-index: 1;
      }
      .shop-hero-mobile-cat {
        display: block;
        width: 100%;
        background: none;
        border: none;
        border-top: 1px solid #2e2e2e;
        cursor: pointer;
        color: #ffffff;
        font-size: 13px;
        font-weight: 700;
        letter-spacing: 0.07em;
        text-transform: uppercase;
        text-align: left;
        padding: 13px 16px;
        transition: background 0.15s, color 0.15s;
      }
      .shop-hero-mobile-cat:hover {
        background: #252525;
      }
      .shop-hero-mobile-cat.active {
        color: #c41e3a;
      }
    `}</style>
    </div>
  );
}

