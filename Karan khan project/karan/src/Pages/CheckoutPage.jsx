// CheckoutPage.jsx
import { useState } from "react";
import { useCart } from "../Context/CartContext";
import { useBilling } from "../Context/BillingContext";
import { useNavigate } from "react-router-dom";
import CheckoutHero from "../Components/Checkout/CheckoutHero";
import CouponToggle from "../Components/Checkout/CouponToggle";
import BillingForm from "../Components/Checkout/BillingForm";
import OrderSummary from "../Components/Checkout/OrderSummary";

/* ─── Icon helpers ──────────────────────────────────────────────── */
function MenuSvg() {
  return <svg viewBox="0 0 24 24" width={18} height={18} fill="none" stroke="currentColor" strokeWidth="2"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>;
}
function CartSvg({ s = 20 }) {
  return <svg viewBox="0 0 24 24" width={s} height={s} fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg>;
}
function HeartSvg({ s = 20 }) {
  return <svg viewBox="0 0 24 24" width={s} height={s} fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>;
}
function ZapSvg() {
  return <svg viewBox="0 0 24 24" width={20} height={20} fill="none" stroke="currentColor" strokeWidth="1.8"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>;
}
function UserSvg({ s = 20 }) {
  return <svg viewBox="0 0 24 24" width={s} height={s} fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>;
}
function SearchSvg() {
  return <svg viewBox="0 0 24 24" width={18} height={18} fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>;
}
function ChevSvg() {
  return <svg viewBox="0 0 24 24" width={14} height={14} fill="none" stroke="currentColor" strokeWidth="2"><polyline points="6 9 12 15 18 9"/></svg>;
}
function CheckSvg() {
  return <svg viewBox="0 0 24 24" width={20} height={20} fill="none" stroke="currentColor" strokeWidth="2.5" style={{ flexShrink: 0 }}><circle cx="12" cy="12" r="10"/><polyline points="9 12 11 14 15 10"/></svg>;
}

function Badge({ n }) {
  return (
    <span style={{ position:"absolute",top:-8,right:-8,background:"#c41e3a",color:"#fff",borderRadius:"50%",width:17,height:17,fontSize:10,fontWeight:700,display:"flex",alignItems:"center",justifyContent:"center" }}>{n}</span>
  );
}

function KKLogo({ dark = false }) {
  const t = dark ? "#fff" : "#111", d = dark ? "#555" : "#ccc", s = dark ? "#aaa" : "#777";
  return (
    <div style={{ display:"flex",alignItems:"center",cursor:"pointer",userSelect:"none" }}>
      <span style={{ fontFamily:"Georgia,serif",fontWeight:900,fontSize:26,color:t,letterSpacing:-2,lineHeight:1 }}>KK</span>
      <div style={{ width:1,height:32,background:d,margin:"0 8px" }}/>
      <div style={{ display:"flex",flexDirection:"column",gap:1 }}>
        <span style={{ fontSize:9,fontWeight:600,letterSpacing:"0.2em",textTransform:"uppercase",color:s }}>Karan</span>
        <span style={{ fontSize:9,fontWeight:600,letterSpacing:"0.2em",textTransform:"uppercase",color:s }}>Khan</span>
      </div>
    </div>
  );
}

const NAV = ["HOME","SHOP","BLOG","ABOUT US","CONTACT US"];

const INITIAL_FORM = {
  firstName:"", lastName:"", company:"",
  country:"Pakistan", street1:"", street2:"",
  city:"", state:"Khyber Pakhtunkhwa", postcode:"",
  phone:"", email:"",
  shipToDifferent: false,
  notes:"",
};

/* ─── Inner page (uses CartContext) ─────────────────────────────── */
function CheckoutInner() {
  const { items } = useCart();
  const { saveBillingInfo } = useBilling();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [saving, setSaving] = useState(false);

  const handlePlaceOrder = async () => {
    // Validate required fields
    if (!formData.firstName || !formData.lastName || !formData.email) {
      alert("Please fill in all required fields (Name, Email)");
      return;
    }

    setSaving(true);
    try {
      // Save billing information with cart items to database
      await saveBillingInfo(formData, items);
      alert("Order placed successfully! Your billing information has been saved to database.");
      navigate('/Dashboard_Billing');
    } catch (error) {
      console.error('Error saving order:', error);
      alert("Error saving order. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  const FS = { fontFamily:"Arial, Helvetica, sans-serif" };

  return (
    <div style={{ ...FS, minHeight:"100vh", background:"#fff" }}>
      <CheckoutHero activeStep={1}/>
      <div className="co-body">
        <CouponToggle/>
        <div className="co-notice">
          <CheckSvg/>
          <span>Customer matched zone "Delivery Charges"</span>
        </div>

        <div className="co-layout">
          <div className="co-left">
            <BillingForm formData={formData} setFormData={setFormData}/>
          </div>

          {/* order summary */}
          <div className="co-right">
            <OrderSummary onPlaceOrder={handlePlaceOrder} saving={saving}/>
          </div>
        </div>
      </div>

      <div className="co-bottom-spacer"/>

      <style>{`
        .co-desktop-header { display: none; }
        .co-desktop-nav    { display: none; }
        .co-mobile-banner  { display: block; }
        @media (min-width: 768px) {
          .co-desktop-header {
            display: flex;
            align-items: center;
            gap: 16px;
            border-bottom: 1px solid #e5e5e5;
            padding: 12px 20px;
          }
          .co-desktop-nav {
            display: flex;
            background: #222;
            align-items: center;
            padding: 0 20px;
          }
          .co-mobile-header  { display: none !important; }
          .co-mobile-banner  { display: none !important; }
          .co-bottom-nav     { display: none !important; }
          .co-bottom-spacer  { display: none !important; }
        }

        .co-browse-btn {
          display: flex; align-items: center; gap: 10px;
          background: #c41e3a; border: none; cursor: pointer;
          color: #fff; padding: 13px 16px;
          font-size: 13px; font-weight: 700; letter-spacing: 0.06em;
          text-transform: uppercase; margin-right: 32px;
          font-family: Arial, Helvetica, sans-serif; white-space: nowrap;
        }
        .co-browse-btn:hover { background: #a0182f; }
        .co-nav-link {
          background: none; border: none; cursor: pointer;
          color: #aaa; font-size: 13px; font-weight: 500;
          padding: 14px 0; border-bottom: 2px solid transparent;
          transition: color 0.15s, border-color 0.15s;
          font-family: Arial, Helvetica, sans-serif; white-space: nowrap;
        }
        .co-nav-link:hover { color: #fff; }
        .co-nav-link.active { color: #fff; border-bottom-color: #c41e3a; font-weight: 600; }

        .co-mobile-header {
          display: flex; align-items: center; justify-content: space-between;
          padding: 10px 14px; border-bottom: 1px solid #ddd;
        }
        .co-mobile-menu-btn {
          display: flex; align-items: center; gap: 6px;
          background: none; border: none; cursor: pointer;
          font-weight: 700; font-size: 13px; color: #222;
          text-transform: uppercase; letter-spacing: 0.04em;
          font-family: Arial, Helvetica, sans-serif;
        }

        .co-mobile-overlay {
          position: fixed; inset: 0; z-index: 100;
          background: #1a1a1a; overflow-y: auto;
        }
        .co-mobile-overlay-hdr {
          display: flex; align-items: center; justify-content: space-between;
          padding: 10px 14px; border-bottom: 1px solid #333;
        }
        .co-mobile-nav-link {
          display: block; width: 100%; background: none; border: none;
          border-bottom: 1px solid #2e2e2e; cursor: pointer;
          color: #ddd; font-size: 13px; font-weight: 600;
          text-align: left; padding: 14px 16px;
          text-transform: uppercase; letter-spacing: 0.06em;
          font-family: Arial, Helvetica, sans-serif;
        }
        .co-mobile-nav-link:hover { background: #252525; color: #fff; }

        .co-mobile-banner {
          background: #111;
          color: #fff;
          font-size: 15px; font-weight: 700; letter-spacing: 0.06em;
          text-align: center; padding: 13px 0; text-transform: uppercase;
        }

        .co-body {
          max-width: 1200px;
          margin: 0 auto;
          padding: 28px 20px 48px;
        }
        @media (max-width: 767px) {
          .co-body { padding: 16px 14px 24px; }
        }

        .co-notice {
          background: #3a9b3a; color: #fff;
          display: flex; align-items: center; gap: 10px;
          padding: 13px 20px; font-size: 13.5px;
          margin-bottom: 28px;
          font-family: Arial, Helvetica, sans-serif;
        }

        .co-layout {
          display: grid;
          grid-template-columns: 1fr;
          gap: 32px;
          align-items: start;
        }
        @media (min-width: 900px) {
          .co-layout { grid-template-columns: 1fr 420px; }
        }

        .co-footer { border-top: 1px solid #e5e5e5; margin-top: 24px; }
        .co-footer-grid {
          max-width: 1200px; margin: 0 auto;
          padding: 40px 20px 32px;
          display: grid; grid-template-columns: repeat(auto-fit, minmax(160px,1fr)); gap: 32px;
        }
        .co-footer-head {
          margin: 0 0 14px; font-size: 11px; font-weight: 700;
          text-transform: uppercase; letter-spacing: 0.15em; color: #222;
        }

        .co-bottom-nav {
          position: fixed; bottom: 0; left: 0; right: 0;
          z-index: 50; background: #fff; border-top: 1px solid #e5e5e5;
          display: flex;
        }
        .co-bottom-btn {
          flex: 1; display: flex; flex-direction: column;
          align-items: center; justify-content: center;
          padding: 8px 0; background: none; border: none;
          cursor: pointer; color: #555;
          font-family: Arial, Helvetica, sans-serif;
        }
        .co-bottom-btn span { font-size: 10px; margin-top: 2px; color: #555; }
        .co-bottom-spacer { height: 64px; }
      `}</style>
    </div>
  );
}

export default function CheckoutPage() {
  return (
    // <CartProvider>
      <CheckoutInner/>
    // </CartProvider>
  );
}
