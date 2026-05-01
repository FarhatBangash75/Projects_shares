
import { ProductCardShop } from "./ProductCardShop";

export default function ProductGrid({ products, cols }) {
  if (!products || products.length === 0) {
    return (
      <div className="pg-empty">
        <p>No products found in this range.</p>
      </div>
    );
  }

  return (
    <div className={`pg-grid pg-cols-${cols}`}>
      {products.map((p) => (
        <ProductCardShop key={p.id} product={p} />
      ))}

      <style>{`
        .pg-empty {
          font-family: Arial, Helvetica, sans-serif;
          text-align: center;
          padding: 80px 0;
          color: #888;
          font-size: 15px;
        }

        .pg-grid {
          display: grid;
          gap: 16px;
          padding: 16px 0;
        }

        /* Mobile always 2 cols */
        .pg-cols-2,
        .pg-cols-3,
        .pg-cols-4 {
          grid-template-columns: repeat(2, 1fr);
        }

        @media (min-width: 640px) {
          .pg-cols-2 { grid-template-columns: repeat(2, 1fr); }
          .pg-cols-3 { grid-template-columns: repeat(3, 1fr); }
          .pg-cols-4 { grid-template-columns: repeat(3, 1fr); }
        }

        @media (min-width: 1024px) {
          .pg-cols-4 { grid-template-columns: repeat(4, 1fr); }
        }
      `}</style>
    </div>
  );
}
