
export default function Pagination({ page, totalPages, setPage }) {
  if (totalPages <= 1) return null;

  const go = (n) => {
    setPage(n);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="pag-root">
      {/* Prev */}
      <button
        onClick={() => go(Math.max(1, page - 1))}
        disabled={page === 1}
        className="pag-btn pag-arrow"
      >
        ‹
      </button>

      {/* Page numbers */}
      {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
        <button
          key={n}
          onClick={() => go(n)}
          className={"pag-btn" + (page === n ? " active" : "")}
        >
          {n}
        </button>
      ))}

      {/* Next */}
      <button
        onClick={() => go(Math.min(totalPages, page + 1))}
        disabled={page === totalPages}
        className="pag-btn pag-arrow"
      >
        ›
      </button>

      <style>{`
        .pag-root {
          font-family: Arial, Helvetica, sans-serif;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 4px;
          padding: 36px 0 44px;
        }
        .pag-btn {
          width: 36px;
          height: 36px;
          border: 1px solid #ddd;
          background: #fff;
          cursor: pointer;
          font-size: 13px;
          font-weight: 500;
          color: #666;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: border-color 0.15s, color 0.15s, background 0.15s;
          font-family: Arial, Helvetica, sans-serif;
        }
        .pag-btn:hover:not(:disabled) {
          border-color: #c41e3a;
          color: #c41e3a;
        }
        .pag-btn:disabled {
          opacity: 0.38;
          cursor: not-allowed;
        }
        .pag-btn.active {
          background: #c41e3a;
          border-color: #c41e3a;
          color: #fff;
          font-weight: 700;
        }
        .pag-btn.active:hover {
          background: #a0182f;
          border-color: #a0182f;
          color: #fff;
        }
        .pag-arrow {
          font-size: 18px;
          font-weight: 400;
        }
      `}</style>
    </div>
  );
}
