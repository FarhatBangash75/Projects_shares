import { useState } from "react";

const CONTACT_INFO = [
  {
    icon: (
      <svg viewBox="0 0 24 24" width={22} height={22} fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
        <polyline points="22,6 12,13 2,6"/>
      </svg>
    ),
    label: "Email",
    value: "info@karankhan.com.pk",
    href: "mailto:info@karankhan.com.pk",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" width={22} height={22} fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.58 3.38 2 2 0 0 1 3.54 1h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 8.91a16 16 0 0 0 6.29 6.29l.75-.75a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
      </svg>
    ),
    label: "Phone",
    value: "0336-4494752",
    href: "tel:03364494752",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" width={22} height={22} fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
        <circle cx="12" cy="10" r="3"/>
      </svg>
    ),
    label: "Address",
    value: "Swat, KPK, Pakistan",
    href: null,
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" width={22} height={22} fill="none" stroke="currentColor" strokeWidth="1.6">
        <circle cx="12" cy="12" r="10"/>
        <line x1="2" y1="12" x2="22" y2="12"/>
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
      </svg>
    ),
    label: "Website",
    value: "www.karankhan.com.pk",
    href: "https://www.karankhan.com.pk",
  },
];

const SOCIAL = [
  {
    label: "Facebook",
    href: "#",
    icon: <svg viewBox="0 0 24 24" width={18} height={18} fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>,
  },
  {
    label: "Instagram",
    href: "#",
    icon: <svg viewBox="0 0 24 24" width={18} height={18} fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>,
  },
  {
    label: "WhatsApp",
    href: "https://wa.me/923364494752",
    icon: (
      <svg viewBox="0 0 24 24" width={18} height={18} fill="currentColor">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/>
      </svg>
    ),
  },
  {
    label: "YouTube",
    href: "#",
    icon: <svg viewBox="0 0 24 24" width={18} height={18} fill="currentColor"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.95C5.12 20 12 20 12 20s6.88 0 8.59-.47a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/><polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="#fff"/></svg>,
  },
];

export default function ContactContent() {
  const [form, setForm]     = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent]     = useState(false);
  const [loading, setLoading] = useState(false);
  const [focused, setFocused] = useState("");
  const [error, setError] = useState("");

  const set = (k) => (e) => setForm((p) => ({ ...p, [k]: e.target.value }));
const handleSubmit = async (e) => {
  e.preventDefault();

  if (!form.name || !form.email || !form.message) {
    setError("Please fill in all required fields");
    return;
  }

  setError("");
  setLoading(true);

  try {
    const response = await fetch('http://localhost:5000/api/contact', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(form)
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Failed to send message');
    }

    setSent(true);
    setForm({ name: "", email: "", subject: "", message: "" });

  } catch (err) {
    setError(err.message);
    console.error(err);
  } finally {
    setLoading(false);
  }
};

  return (
    <section className="cc-root">
      <div className="cc-bg-deco" aria-hidden="true">
        <div className="cc-deco-circle cc-deco-1"/>
        <div className="cc-deco-circle cc-deco-2"/>
        <div className="cc-deco-line cc-deco-line-1"/>
        <div className="cc-deco-line cc-deco-line-2"/>
      </div>

      {/* ── Page heading ── */}
      <div className="cc-heading-wrap">
        <p className="cc-eyebrow">We'd love to hear from you</p>
        <h1 className="cc-title">Contact Us</h1>
        <div className="cc-title-bar"/>
      </div>
      <div className="cc-card">
        <div className="cc-left">

          <div className="cc-left-inner">
            <h2 className="cc-left-heading">Get in Touch</h2>
            <p className="cc-left-sub">
              Reach out to us and we'll respond as soon as possible. We're here to help.
            </p>

            <div className="cc-info-list">
              {CONTACT_INFO.map(({ icon, label, value, href }) => (
                <div key={label} className="cc-info-item">
                  <div className="cc-info-icon">{icon}</div>
                  <div className="cc-info-text">
                    <span className="cc-info-label">{label}</span>
                    {href ? (
                      <a href={href} className="cc-info-value cc-info-link">{value}</a>
                    ) : (
                      <span className="cc-info-value">{value}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Social links */}
            <div className="cc-social-wrap">
              <span className="cc-social-label">Follow us</span>
              <div className="cc-social-icons">
                {SOCIAL.map(({ label, href, icon }) => (
                  <a key={label} href={href} className="cc-social-btn" aria-label={label} target="_blank" rel="noreferrer">
                    {icon}
                  </a>
                ))}
              </div>
            </div>
          </div>
          <div className="cc-left-pattern" aria-hidden="true">
            {Array.from({ length: 20 }).map((_, i) => (
              <div key={i} className="cc-dot"/>
            ))}
          </div>
        </div>

        <div className="cc-right">
          {sent ? (
            <div className="cc-success">
              <div className="cc-success-icon">
                <svg viewBox="0 0 24 24" width={36} height={36} fill="none" stroke="#fff" strokeWidth="2.5">
                  <circle cx="12" cy="12" r="10"/>
                  <polyline points="9 12 11 14 15 10"/>
                </svg>
              </div>
              <h3 className="cc-success-title">Message Sent!</h3>
              <p className="cc-success-text">Thank you for reaching out. We'll get back to you within 24 hours.</p>
              <button className="cc-send-another" onClick={() => { setSent(false); setForm({ name:"",email:"",subject:"",message:"" }); }}>
                Send another message
              </button>
            </div>
          ) : (
            <form className="cc-form" onSubmit={handleSubmit} noValidate>
              <h2 className="cc-form-heading">Send a Message</h2>
              
              {error && (
                <div style={{
                  background: '#fee',
                  border: '1px solid #c41e3a',
                  borderRadius: '6px',
                  padding: '12px 16px',
                  marginBottom: '20px',
                  color: '#c41e3a',
                  fontSize: '13px',
                  fontWeight: 500
                }}>
                  {error}
                </div>
              )}

              {/* Name + Email row */}
              <div className="cc-form-row">
                <div className={`cc-field${focused === "name" ? " cc-focused" : ""}${form.name ? " cc-filled" : ""}`}>
                  <label className="cc-label">Your Name <span className="cc-req">*</span></label>
                  <input
                    type="text"
                    className="cc-input"
                    value={form.name}
                    onChange={set("name")}
                    onFocus={() => setFocused("name")}
                    onBlur={() => setFocused("")}
                    required
                  />
                  <div className="cc-input-bar"/>
                </div>

                <div className={`cc-field${focused === "email" ? " cc-focused" : ""}${form.email ? " cc-filled" : ""}`}>
                  <label className="cc-label">Your Email <span className="cc-req">*</span></label>
                  <input
                    type="email"
                    className="cc-input"
                    value={form.email}
                    onChange={set("email")}
                    onFocus={() => setFocused("email")}
                    onBlur={() => setFocused("")}
                    required
                  />
                  <div className="cc-input-bar"/>
                </div>
              </div>

              {/* Subject */}
              <div className={`cc-field${focused === "subject" ? " cc-focused" : ""}${form.subject ? " cc-filled" : ""}`}>
                <label className="cc-label">Subject</label>
                <input
                  type="text"
                  className="cc-input"
                  value={form.subject}
                  onChange={set("subject")}
                  onFocus={() => setFocused("subject")}
                  onBlur={() => setFocused("")}
                />
                <div className="cc-input-bar"/>
              </div>

              {/* Message */}
              <div className={`cc-field cc-field-textarea${focused === "message" ? " cc-focused" : ""}${form.message ? " cc-filled" : ""}`}>
                <label className="cc-label">Your Message <span className="cc-req">*</span></label>
                <textarea
                  className="cc-textarea"
                  rows={5}
                  value={form.message}
                  onChange={set("message")}
                  onFocus={() => setFocused("message")}
                  onBlur={() => setFocused("")}
                  required
                />
                <div className="cc-input-bar"/>
              </div>

              <button type="submit" className={`cc-submit-btn${loading ? " cc-loading" : ""}`} disabled={loading}>
                {loading ? (
                  <span className="cc-spinner"/>
                ) : (
                  <>
                    SEND MESSAGE
                    <svg viewBox="0 0 24 24" width={16} height={16} fill="none" stroke="currentColor" strokeWidth="2.5" style={{ marginLeft:8 }}>
                      <line x1="5" y1="12" x2="19" y2="12"/>
                      <polyline points="12 5 19 12 12 19"/>
                    </svg>
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;600;700&family=DM+Sans:wght@300;400;500;600&display=swap');
        .cc-root {
          position: relative;
          background: #faf9f7;
          padding: 64px 24px 80px;
          overflow: hidden;
          font-family: 'DM Sans', Arial, sans-serif;
        }
        @media (max-width: 640px) {
          .cc-root { padding: 40px 16px 60px; }
        }
        .cc-bg-deco { position: absolute; inset: 0; pointer-events: none; overflow: hidden; }
        .cc-deco-circle {
          position: absolute;
          border-radius: 50%;
          opacity: 0.06;
        }
        .cc-deco-1 {
          width: 500px; height: 500px;
          background: #c41e3a;
          top: -150px; right: -150px;
        }
        .cc-deco-2 {
          width: 300px; height: 300px;
          background: #1a1a1a;
          bottom: -80px; left: -80px;
        }
        .cc-deco-line {
          position: absolute;
          background: linear-gradient(90deg, transparent, #c41e3a22, transparent);
          height: 1px;
          width: 100%;
          left: 0;
        }
        .cc-deco-line-1 { top: 33%; }
        .cc-deco-line-2 { top: 67%; opacity: 0.5; }

        .cc-heading-wrap {
          text-align: center;
          margin-bottom: 48px;
          position: relative;
          z-index: 1;
        }
        .cc-eyebrow {
          font-family: 'DM Sans', sans-serif;
          font-size: 11px;
          font-weight: 500;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          color: #c41e3a;
          margin: 0 0 10px;
        }
        .cc-title {
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: clamp(38px, 5vw, 58px);
          font-weight: 700;
          color: #111;
          margin: 0 0 14px;
          letter-spacing: -0.01em;
          line-height: 1.1;
        }
        .cc-title-bar {
          width: 48px;
          height: 3px;
          background: #c41e3a;
          margin: 0 auto;
        }

        .cc-card {
          position: relative;
          z-index: 1;
          max-width: 1000px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1fr 1.4fr;
          border-radius: 2px;
          overflow: hidden;
          box-shadow: 0 20px 60px rgba(0,0,0,0.10), 0 4px 16px rgba(0,0,0,0.06);
        }
        @media (max-width: 820px) {
          .cc-card { grid-template-columns: 1fr; }
        }

        .cc-left {
          background: #1a1a1a;
          color: #fff;
          position: relative;
          overflow: hidden;
          padding: 0;
        }
        .cc-left-inner {
          position: relative;
          z-index: 2;
          padding: 44px 36px 40px;
          height: 100%;
          box-sizing: border-box;
          display: flex;
          flex-direction: column;
        }
        @media (max-width: 640px) {
          .cc-left-inner { padding: 32px 24px; }
        }

        .cc-left-heading {
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: 28px;
          font-weight: 700;
          color: #fff;
          margin: 0 0 10px;
          letter-spacing: 0.01em;
        }
        .cc-left-sub {
          font-size: 13.5px;
          color: #888;
          line-height: 1.7;
          margin: 0 0 36px;
        }

        /* Contact info items */
        .cc-info-list {
          display: flex;
          flex-direction: column;
          gap: 22px;
          flex: 1;
        }
        .cc-info-item {
          display: flex;
          align-items: flex-start;
          gap: 14px;
        }
        .cc-info-icon {
          width: 42px;
          height: 42px;
          border-radius: 50%;
          background: rgba(196,30,58,0.15);
          border: 1px solid rgba(196,30,58,0.25);
          display: flex;
          align-items: center;
          justify-content: center;
          color: #c41e3a;
          flex-shrink: 0;
          transition: background 0.2s;
        }
        .cc-info-item:hover .cc-info-icon {
          background: rgba(196,30,58,0.28);
        }
        .cc-info-text {
          display: flex;
          flex-direction: column;
          gap: 2px;
          padding-top: 2px;
        }
        .cc-info-label {
          font-size: 11px;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #666;
          font-weight: 500;
        }
        .cc-info-value {
          font-size: 14px;
          color: #ddd;
          font-weight: 400;
          line-height: 1.4;
        }
        .cc-info-link {
          text-decoration: none;
          transition: color 0.15s;
        }
        .cc-info-link:hover { color: #c41e3a; }

        /* Social */
        .cc-social-wrap {
          margin-top: 36px;
          border-top: 1px solid #2e2e2e;
          padding-top: 24px;
        }
        .cc-social-label {
          font-size: 11px;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #555;
          display: block;
          margin-bottom: 14px;
          font-weight: 500;
        }
        .cc-social-icons {
          display: flex;
          gap: 10px;
        }
        .cc-social-btn {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          background: #2a2a2a;
          border: 1px solid #333;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #888;
          text-decoration: none;
          transition: background 0.15s, color 0.15s, border-color 0.15s;
        }
        .cc-social-btn:hover {
          background: #c41e3a;
          color: #fff;
          border-color: #c41e3a;
        }

        /* Dot pattern */
        .cc-left-pattern {
          position: absolute;
          bottom: 24px;
          right: 24px;
          display: grid;
          grid-template-columns: repeat(5, 8px);
          gap: 6px;
          z-index: 1;
          opacity: 0.12;
        }
        .cc-dot {
          width: 3px;
          height: 3px;
          border-radius: 50%;
          background: #fff;
        }

        .cc-right {
          background: #fff;
          padding: 44px 40px 44px;
          box-sizing: border-box;
        }
        @media (max-width: 640px) {
          .cc-right { padding: 32px 20px; }
        }

        .cc-form-heading {
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: 24px;
          font-weight: 700;
          color: #111;
          margin: 0 0 30px;
        }

        /* Form layout */
        .cc-form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
        }
        @media (max-width: 540px) {
          .cc-form-row { grid-template-columns: 1fr; }
        }

        /* Field — animated underline style */
        .cc-field {
          position: relative;
          margin-bottom: 26px;
        }
        .cc-field-textarea {
          margin-bottom: 28px;
        }
        .cc-label {
          display: block;
          font-size: 12px;
          font-weight: 500;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #888;
          margin-bottom: 8px;
          transition: color 0.2s;
        }
        .cc-focused .cc-label { color: #c41e3a; }
        .cc-req { color: #c41e3a; }

        .cc-input,
        .cc-textarea {
          display: block;
          width: 100%;
          border: 1px solid #e0e0e0;
          border-radius: 2px;
          padding: 11px 14px;
          font-size: 14px;
          font-family: 'DM Sans', Arial, sans-serif;
          color: #222;
          background: #fafafa;
          outline: none;
          box-sizing: border-box;
          transition: border-color 0.2s, background 0.2s;
          -webkit-appearance: none;
        }
        .cc-input:focus,
        .cc-textarea:focus {
          border-color: #c41e3a;
          background: #fff;
        }
        .cc-textarea {
          resize: vertical;
          min-height: 110px;
          line-height: 1.6;
        }

        /* Animated bottom bar */
        .cc-input-bar {
          position: absolute;
          bottom: 0; left: 0;
          width: 0;
          height: 2px;
          background: #c41e3a;
          transition: width 0.25s ease;
          pointer-events: none;
        }
        .cc-focused .cc-input-bar { width: 100%; }

        /* Submit button */
        .cc-submit-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          background: #1a1a1a;
          color: #fff;
          border: none;
          cursor: pointer;
          padding: 14px 32px;
          font-size: 13px;
          font-weight: 600;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          font-family: 'DM Sans', Arial, sans-serif;
          transition: background 0.2s, transform 0.15s;
          border-radius: 2px;
          min-width: 180px;
        }
        .cc-submit-btn:hover:not(:disabled) {
          background: #c41e3a;
          transform: translateY(-1px);
        }
        .cc-submit-btn:active:not(:disabled) { transform: translateY(0); }
        .cc-submit-btn:disabled { opacity: 0.7; cursor: not-allowed; }
        .cc-loading { pointer-events: none; }

        /* Spinner */
        .cc-spinner {
          width: 18px;
          height: 18px;
          border: 2px solid rgba(255,255,255,0.3);
          border-top-color: #fff;
          border-radius: 50%;
          animation: cc-spin 0.7s linear infinite;
          display: inline-block;
        }
        @keyframes cc-spin { to { transform: rotate(360deg); } }

        /* Success state */
        .cc-success {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          min-height: 340px;
          padding: 20px;
        }
        .cc-success-icon {
          width: 72px;
          height: 72px;
          border-radius: 50%;
          background: #c41e3a;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 20px;
        }
        .cc-success-title {
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: 28px;
          font-weight: 700;
          color: #111;
          margin: 0 0 10px;
        }
        .cc-success-text {
          font-size: 14px;
          color: #666;
          line-height: 1.7;
          margin: 0 0 28px;
          max-width: 300px;
        }
        .cc-send-another {
          background: none;
          border: 1px solid #ddd;
          cursor: pointer;
          padding: 10px 20px;
          font-size: 13px;
          color: #666;
          font-family: 'DM Sans', Arial, sans-serif;
          letter-spacing: 0.04em;
          border-radius: 2px;
          transition: border-color 0.15s, color 0.15s;
        }
        .cc-send-another:hover { border-color: #c41e3a; color: #c41e3a; }

        .cc-card {
          animation: cc-fadeup 0.5s ease both;
        }
        .cc-heading-wrap {
          animation: cc-fadeup 0.4s ease both;
        }
        @keyframes cc-fadeup {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  );
}
