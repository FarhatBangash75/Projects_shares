
export default function BlogHero() {
  return (
    <div className="bh-root">
      <svg className="bh-wave" viewBox="0 0 1440 280" preserveAspectRatio="xMidYMid slice">
        <path d="M0,140 C200,220 450,60 700,140 C900,200 1100,80 1300,150 C1390,185 1430,120 1440,140 L1440,280 L0,280 Z"  fill="white" opacity="0.04"/>
        <path d="M0,180 C250,100 500,260 750,170 C950,100 1150,220 1440,160 L1440,280 L0,280 Z" fill="white" opacity="0.035"/>
        <path d="M0,100 C180,180 380,40 620,110 C840,170 1060,30 1280,100 C1380,135 1430,75 1440,95 L1440,280 L0,280 Z" fill="white" opacity="0.025"/>
        <path d="M0,200 C300,120 600,280 900,190 C1100,130 1280,250 1440,200 L1440,280 L0,280 Z" fill="white" opacity="0.015"/>
      </svg>

      <div className="bh-inner">
        <h1 className="bh-title">Blog</h1>
        <nav className="bh-breadcrumb">
          <span className="bh-bc-link">Home</span>
          <span className="bh-bc-sep"> / </span>
          <span className="bh-bc-current">Blog</span>
        </nav>
      </div>

      <style>{`
        .bh-root {
          position: relative;
          background: #1a1a1a;
          overflow: hidden;
          font-family: Arial, Helvetica, sans-serif;
        }
        .bh-wave {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
        }
        .bh-inner {
          position: relative;
          z-index: 1;
          text-align: center;
          padding: 72px 20px 60px;
        }
        .bh-title {
          font-size: clamp(52px, 8vw, 88px);
          font-weight: 900;
          color: #fff;
          margin: 0 0 14px;
          letter-spacing: -0.02em;
          line-height: 1;
          font-family: Arial, Helvetica, sans-serif;
        }
        .bh-breadcrumb {
          font-size: 14px;
          color: #aaa;
        }
        .bh-bc-link {
          cursor: pointer;
          transition: color 0.15s;
        }
        .bh-bc-link:hover { color: #fff; }
        .bh-bc-sep { margin: 0 6px; color: #555; }
        .bh-bc-current { color: #ccc; }

        @media (max-width: 640px) {
          .bh-inner { padding: 44px 16px 36px; }
          .bh-title { font-size: 48px; }
        }
      `}</style>
    </div>
  );
}
