

const PER_PAGE_OPTIONS = [9, 12, 18, 24];
function GridIcon2({ active }) {
  return (
    <svg viewBox="0 0 18 18" width={18} height={18}>
      <rect x="1" y="1" width="7" height="7" fill={active ? "#222" : "#bbb"} />
      <rect x="10" y="1" width="7" height="7" fill={active ? "#222" : "#bbb"} />
      <rect x="1" y="10" width="7" height="7" fill={active ? "#222" : "#bbb"} />
      <rect x="10" y="10" width="7" height="7" fill={active ? "#222" : "#bbb"} />
    </svg>
  );
}
function GridIcon3({ active }) {
  const c = active ? "#222" : "#bbb";
  return (
    <svg viewBox="0 0 18 18" width={18} height={18}>
      {[0, 1, 2].map((col) =>
        [0, 1, 2].map((row) => (
          <rect
            key={`${col}-${row}`}
            x={1 + col * 6}
            y={1 + row * 6}
            width="4"
            height="4"
            fill={c}
          />
        ))
      )}
    </svg>
  );
}
function GridIcon4({ active }) {
  const c = active ? "#222" : "#bbb";
  return (
    <svg viewBox="0 0 20 20" width={18} height={18}>
      {[0, 1, 2, 3].map((col) =>
        [0, 1, 2, 3].map((row) => (
          <rect
            key={`${col}-${row}`}
            x={1 + col * 5}
            y={1 + row * 5}
            width="3"
            height="3"
            fill={c}
          />
        ))
      )}
    </svg>
  );
}
function FilterSvg() {
  return (
    <svg
      viewBox="0 0 24 24"
      width={16}
      height={16}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <line x1="3" y1="6" x2="21" y2="6" />
      <line x1="6" y1="12" x2="18" y2="12" />
      <line x1="10" y1="18" x2="14" y2="18" />
    </svg>
  );
}

export default function ShopToolbar({
  cols,
  setCols,
  perPage,
  setPerPage,
  filtersOpen,
  toggleFilters,
  title="Shop"
}) {
  return (
    <div className="shop-toolbar-root">
      {/* Breadcrumb */}
      <span className="shop-toolbar-breadcrumb">
        <span className="shop-toolbar-home">Home</span>
        <span className="shop-toolbar-sep"> / </span>
        <span className="shop-toolbar-current">{title}</span>
      </span>

      {/* Right controls */}
      <div className="shop-toolbar-right">
        {/* Show per page (desktop only) */}
        <div className="shop-toolbar-show">
          <span className="shop-toolbar-show-label">Show :</span>
          {PER_PAGE_OPTIONS.map((n, i, arr) => (
            <span key={n} className="shop-toolbar-show-item">
              <button
                onClick={() => setPerPage(n)}
                className={
                  "shop-toolbar-show-btn" + (perPage === n ? " active" : "")
                }
              >
                {n}
              </button>
              {i < arr.length - 1 && (
                <span className="shop-toolbar-show-slash"> / </span>
              )}
            </span>
          ))}
        </div>

        {/* Grid column icons */}
        <div className="shop-toolbar-grids">
          <button
            onClick={() => setCols(2)}
            className={"shop-toolbar-grid-btn" + (cols === 2 ? " active" : "")}
            title="2 columns"
          >
            <GridIcon2 active={cols === 2} />
          </button>
          <button
            onClick={() => setCols(3)}
            className={"shop-toolbar-grid-btn" + (cols === 3 ? " active" : "")}
            title="3 columns"
          >
            <GridIcon3 active={cols === 3} />
          </button>
          <button
            onClick={() => setCols(4)}
            className={"shop-toolbar-grid-btn" + (cols === 4 ? " active" : "")}
            title="4 columns"
          >
            <GridIcon4 active={cols === 4} />
          </button>
        </div>

        {/* Filters toggle */}
        <button
          onClick={toggleFilters}
          className="shop-toolbar-filter-btn"
        >
          <FilterSvg />
          <span>Filters</span>
        </button>
      </div>

      <style>{`
        .shop-toolbar-root {
          font-family: Arial, Helvetica, sans-serif;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 14px 0;
          border-bottom: 1px solid #e5e5e5;
        }
        .shop-toolbar-breadcrumb {
          font-size: 14px;
        }
        .shop-toolbar-home {
          color: #666;
          cursor: pointer;
        }
        .shop-toolbar-home:hover {
          color: #111;
        }
        .shop-toolbar-sep {
          color: #999;
          margin: 0 2px;
        }
        .shop-toolbar-current {
          color: #111;
          font-weight: 600;
        }
        .shop-toolbar-right {
          display: flex;
          align-items: center;
          gap: 20px;
        }
        /* Show per page */
        .shop-toolbar-show {
          display: none;
          align-items: center;
          gap: 0;
          font-size: 14px;
          color: #666;
        }
        @media (min-width: 768px) {
          .shop-toolbar-show { display: flex; }
        }
        .shop-toolbar-show-label {
          margin-right: 6px;
          white-space: nowrap;
        }
        .shop-toolbar-show-item {
          display: inline-flex;
          align-items: center;
        }
        .shop-toolbar-show-btn {
          background: none;
          border: none;
          cursor: pointer;
          font-size: 14px;
          color: #666;
          padding: 0 1px;
          font-weight: 400;
          transition: color 0.1s;
        }
        .shop-toolbar-show-btn:hover {
          color: #111;
        }
        .shop-toolbar-show-btn.active {
          color: #111;
          font-weight: 700;
        }
        .shop-toolbar-show-slash {
          color: #bbb;
          margin: 0 3px;
        }
        /* Grid icons */
        .shop-toolbar-grids {
          display: flex;
          align-items: center;
          gap: 4px;
        }
        .shop-toolbar-grid-btn {
          background: none;
          border: 1px solid transparent;
          cursor: pointer;
          padding: 3px;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: border-color 0.15s;
        }
        .shop-toolbar-grid-btn:hover {
          border-color: #ccc;
        }
        .shop-toolbar-grid-btn.active {
          border-color: #999;
        }
        /* Filters button */
        .shop-toolbar-filter-btn {
          background: none;
          border: none;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 14px;
          color: #555;
          font-weight: 500;
          padding: 0;
          transition: color 0.15s;
          white-space: nowrap;
          font-family: Arial, Helvetica, sans-serif;
        }
        .shop-toolbar-filter-btn:hover {
          color: #111;
        }
      `}</style>
    </div>
  );
}
