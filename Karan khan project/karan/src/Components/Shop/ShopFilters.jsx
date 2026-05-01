
const SORT_OPTIONS = [
  "Popularity",
  "Average rating",
  "Newness",
  "Price: low to high",
  "Price: high to low",
];

const PRICE_RANGES = [
  { label: "All", min: 0, max: Infinity },
  { label: "Rs 0 - Rs 3,600", min: 0, max: 3601 },
  { label: "Rs 3,600 - Rs 7,200", min: 3601, max: 7201 },
  { label: "Rs 7,200 - Rs 10,800", min: 7201, max: 10801 },
  { label: "Rs 10,800 - Rs 14,400", min: 10801, max: 14401 },
];

export { SORT_OPTIONS, PRICE_RANGES };

export default function ShopFilter({ sortBy, setSortBy, priceIdx, setPriceIdx }) {
  return (
    <div className="shopfilter-root">
      {/* desktop */}
      <div className="shopfilter-desktop">
        <div className="shopfilter-col">
          <h4 className="shopfilter-heading">SORT BY</h4>
          <ul className="shopfilter-list">
            {SORT_OPTIONS.map((opt) => (
              <li key={opt}>
                <button
                  onClick={() => setSortBy(opt)}
                  className={
                    "shopfilter-opt" + (sortBy === opt ? " active" : "")
                  }
                >
                  {opt}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="shopfilter-col">
          <h4 className="shopfilter-heading">PRICE FILTER</h4>
          <ul className="shopfilter-list">
            {PRICE_RANGES.map((r, i) => (
              <li key={i}>
                <button
                  onClick={() => setPriceIdx(i)}
                  className={
                    "shopfilter-opt" + (priceIdx === i ? " active" : "")
                  }
                >
                  {r.label}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
        {/* mobile */}
        <div className="shopfilter-mobile md:hidden">
        <h4 className="shopfilter-heading">SORT BY</h4>
        <ul className="shopfilter-list">
          {SORT_OPTIONS.map((opt) => (
            <li key={opt}>
              <button
                onClick={() => setSortBy(opt)}
                className={
                  "shopfilter-opt" + (sortBy === opt ? " active" : "")
                }
              >
                {opt}
              </button>
            </li>
          ))}
        </ul>

        <h4 className="shopfilter-heading" style={{ marginTop: 20 }}>
          PRICE FILTER
        </h4>
        <ul className="shopfilter-list">
          {PRICE_RANGES.map((r, i) => (
            <li key={i}>
              <button
                onClick={() => setPriceIdx(i)}
                className={
                  "shopfilter-opt" + (priceIdx === i ? " active" : "")
                }
              >
                {r.label}
              </button>
            </li>
          ))}
        </ul>
      </div>

    <style>{`
    .shopfilter-root {
        font-family: Arial, Helvetica, sans-serif;
        border-top: 1px solid #e8e8e8;
        border-bottom: 1px solid #e8e8e8;
        padding: 22px 0 26px;
        margin-bottom: 0;
    }

    /* Desktop 2-col */
    .shopfilter-desktop {
        display: none;
        grid-template-columns: 1fr 1fr;
        gap: 0;
    }

    /* Mobile single-col */
    .shopfilter-mobile {
        display: block;
    }

    /* FIX: explicitly control both layouts */
    @media (min-width: 768px) {
        .shopfilter-desktop { 
        display: grid; 
        }

        .shopfilter-mobile { 
        display: none; 
        }
    }

    .shopfilter-col {
        padding-right: 24px;
    }

    .shopfilter-heading {
        margin: 0 0 14px;
        font-size: 13px;
        font-weight: 700;
        color: #111;
        letter-spacing: 0.04em;
        text-transform: uppercase;
    }

    .shopfilter-list {
        margin: 0;
        padding: 0;
        list-style: none;
    }

    .shopfilter-list li {
        margin-bottom: 10px;
    }

    .shopfilter-opt {
        background: none;
        border: none;
        cursor: pointer;
        font-size: 14px;
        color: #888;
        font-weight: 400;
        padding: 0;
        text-align: left;
        transition: color 0.15s;
        font-family: Arial, Helvetica, sans-serif;
    }

    .shopfilter-opt:hover {
        color: #333;
    }

    .shopfilter-opt.active {
        color: #111;
        font-weight: 700;
    }
    `}</style>
    </div>
  );
}
