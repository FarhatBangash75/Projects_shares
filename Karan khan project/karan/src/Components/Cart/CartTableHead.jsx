
export default function CartTableHeader() {
  return (
    <>
      <div className="cth-root">
        <div />
        <div className="cth-col">PRODUCT</div>
        <div className="cth-col">PRICE</div>
        <div className="cth-col">QUANTITY</div>
        <div className="cth-col">SUBTOTAL</div>
      </div>

      <style>{`
        .cth-root {
          display: none;
        }
        @media (min-width: 768px) {
          .cth-root {
            display: grid;
            grid-template-columns: 48px 1fr 130px 160px 130px;
            gap: 12px;
            border-bottom: 2px solid #e0e0e0;
            padding-bottom: 12px;
          }
        }
        .cth-col {
          font-size: 13px;
          font-weight: 700;
          color: #111;
          letter-spacing: 0.05em;
          font-family: Arial, Helvetica, sans-serif;
        }
      `}</style>
    </>
  );
}
