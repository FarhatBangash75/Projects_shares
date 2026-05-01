
export default function BlogPagination({ page, totalPages, setPage }) {
  if (totalPages <= 1) return null;

  return (
    <>
      <div className="bp-root">
        <button
          className="bp-btn bp-arrow"
          onClick={() => setPage(Math.max(1, page - 1))}
          disabled={page === 1}
        >
          ‹
        </button>
        {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
          <button
            key={n}
            className={`bp-btn${n === page ? " bp-active" : ""}`}
            onClick={() => setPage(n)}
          >
            {n}
          </button>
        ))}
        <button
          className="bp-btn bp-arrow"
          onClick={() => setPage(Math.min(totalPages, page + 1))}
          disabled={page === totalPages}
        >
          ›
        </button>
      </div>

      <style>{`
        .bp-root {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          margin-top: 48px;
          font-family: Arial, Helvetica, sans-serif;
        }
        .bp-btn {
          min-width: 36px;
          height: 36px;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 1px solid #ddd;
          background: #fff;
          cursor: pointer;
          font-size: 14px;
          color: #555;
          padding: 0 10px;
          transition: background 0.15s, color 0.15s, border-color 0.15s;
          font-family: Arial, Helvetica, sans-serif;
        }
        .bp-btn:hover:not(:disabled) {
          border-color: #c41e3a;
          color: #c41e3a;
        }
        .bp-active {
          background: #c41e3a !important;
          border-color: #c41e3a !important;
          color: #fff !important;
        }
        .bp-arrow { font-size: 20px; line-height: 1; }
        .bp-btn:disabled { opacity: 0.35; cursor: not-allowed; }
      `}</style>
    </>
  );
}
