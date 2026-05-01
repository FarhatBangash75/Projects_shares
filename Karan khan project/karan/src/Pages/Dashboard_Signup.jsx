import { useState } from "react";

const SUPPORT_INFO = [
  {
    icon: (
      <svg viewBox="0 0 24 24" width={22} height={22} fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
      </svg>
    ),
    label: "Security",
    value: "Secure Session Encryption",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" width={22} height={22} fill="none" stroke="currentColor" strokeWidth="1.6">
        <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
      </svg>
    ),
    label: "Uptime",
    value: "Cloud Infrastructure Active",
  }
];

export default function DashboardLogin() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [focused, setFocused] = useState("");
  const [error, setError] = useState("");

  const set = (k) => (e) => setForm((p) => ({ ...p, [k]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    
    try {
      const response = await fetch("http://localhost:5000/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: form.email,
          password: form.password
        }),
      });
      
      const data = await response.json();
      
      if (response.ok) {
        setSuccess(true);
        // Store user data in localStorage or context
        localStorage.setItem("user", JSON.stringify(data.user));
        localStorage.setItem("userId", data.userId);
        
        // Redirect to dashboard after 2 seconds
        setTimeout(() => {
          window.location.href = "/Dashboard"; // Change to your dashboard route
        }, 1000);
      } else {
        setError(data.message || "Login failed. Please try again.");
      }
    } catch (err) {
      console.error("Login error:", err);
      setError("Network error. Please check if backend server is running.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="cc-root">
      <div className="cc-bg-deco" aria-hidden="true">
        <div className="cc-deco-circle cc-deco-1"/>
        <div className="cc-deco-circle cc-deco-2"/>
      </div>

      <div className="cc-heading-wrap">
        <p className="cc-eyebrow">Welcome Back</p>
        <h1 className="cc-title">User Login</h1>
        <div className="cc-title-bar"/>
      </div>

      <div className="cc-card">
        <div className="cc-left">
          <div className="cc-left-inner">
            <h2 className="cc-left-heading">Secure Access</h2>
            <p className="cc-left-sub">
              Access your personalized dashboard and manage your data-driven projects with full administrative control.
            </p>

            <div className="cc-info-list">
              {SUPPORT_INFO.map(({ icon, label, value }) => (
                <div key={label} className="cc-info-item">
                  <div className="cc-info-icon">{icon}</div>
                  <div className="cc-info-text">
                    <span className="cc-info-label">{label}</span>
                    <span className="cc-info-value">{value}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="cc-social-wrap">
              <span className="cc-social-label">System Status</span>
              <div className="cc-status-indicator">
                <span className="cc-pulse-dot"></span>
                <span style={{color: '#888', fontSize: '12px'}}>Systems operational</span>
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
          {success ? (
            <div className="cc-success">
               <div className="cc-success-icon">
                <svg viewBox="0 0 24 24" width={36} height={36} fill="none" stroke="#fff" strokeWidth="2.5">
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
              </div>
              <h3 className="cc-success-title">Success!</h3>
              <p className="cc-success-text">Logging you into your workspace...</p>
            </div>
          ) : (
            <form className="cc-form" onSubmit={handleSubmit}>
              <h2 className="cc-form-heading">Sign In</h2>
              
              {error && (
                <div className="cc-error-message">
                  <span>{error}</span>
                </div>
              )}

              <div className={`cc-field${focused === "email" ? " cc-focused" : ""}`}>
                <label className="cc-label">Email Address</label>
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

              <div className={`cc-field${focused === "password" ? " cc-focused" : ""}`}>
                <label className="cc-label">Password</label>
                <input
                  type="password"
                  className="cc-input"
                  value={form.password}
                  onChange={set("password")}
                  onFocus={() => setFocused("password")}
                  onBlur={() => setFocused("")}
                  required
                />
                <div className="cc-input-bar"/>
              </div>

              <button type="submit" className={`cc-submit-btn${loading ? " cc-loading" : ""}`} disabled={loading}>
                {loading ? <span className="cc-spinner"/> : "LOG IN"}
              </button>
              
              <div style={{display: 'flex', justifyContent: 'space-between', marginTop: '20px', fontSize: '13px'}}>
                 <a href="/forgot-password" style={{color: '#888', textDecoration: 'none'}}>Forgot Password?</a>
                 <span style={{color: '#666'}}>
                   New here? <a href="/Dashboard_Signup" style={{color: '#c41e3a', textDecoration: 'none'}}>Sign Up</a>
                 </span>
              </div>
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
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          justify-content: center;
          overflow: hidden;
          font-family: 'DM Sans', Arial, sans-serif;
        }

        .cc-bg-deco { position: absolute; inset: 0; pointer-events: none; }
        .cc-deco-circle { position: absolute; border-radius: 50%; opacity: 0.05; }
        .cc-deco-1 { width: 500px; height: 500px; background: #c41e3a; top: -150px; right: -150px; }
        .cc-deco-2 { width: 300px; height: 300px; background: #1a1a1a; bottom: -80px; left: -80px; }

        .cc-heading-wrap { text-align: center; margin-bottom: 40px; position: relative; z-index: 1; }
        .cc-eyebrow { font-size: 11px; font-weight: 500; letter-spacing: 0.22em; text-transform: uppercase; color: #c41e3a; margin-bottom: 8px; }
        .cc-title { font-family: 'Cormorant Garamond', serif; font-size: clamp(32px, 4vw, 48px); font-weight: 700; color: #111; margin: 0 0 12px; }
        .cc-title-bar { width: 40px; height: 3px; background: #c41e3a; margin: 0 auto; }

        .cc-card {
          position: relative;
          z-index: 1;
          max-width: 1000px;
          width: 100%;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1fr 1.4fr;
          background: #fff;
          border-radius: 4px;
          overflow: hidden;
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.15);
        }

        @media (max-width: 820px) {
          .cc-card { grid-template-columns: 1fr; }
        }

        .cc-left { background: #1a1a1a; color: #fff; position: relative; overflow: hidden; }
        .cc-left-inner { position: relative; z-index: 2; padding: 48px 40px; display: flex; flex-direction: column; height: 100%; }
        .cc-left-heading { font-family: 'Cormorant Garamond', serif; font-size: 28px; margin-bottom: 12px; }
        .cc-left-sub { font-size: 14px; color: #999; line-height: 1.6; margin-bottom: 40px; }

        .cc-info-list { display: flex; flex-direction: column; gap: 24px; flex-grow: 1; }
        .cc-info-item { display: flex; align-items: center; gap: 16px; }
        .cc-info-icon { 
          width: 44px; height: 44px; border-radius: 50%; background: rgba(196, 30, 58, 0.1); 
          border: 1px solid rgba(196, 30, 58, 0.2); color: #c41e3a; 
          display: flex; align-items: center; justify-content: center; flex-shrink: 0;
        }
        .cc-info-label { font-size: 10px; text-transform: uppercase; letter-spacing: 0.1em; color: #666; display: block; }
        .cc-info-value { font-size: 14px; color: #eee; }

        .cc-right { padding: 48px 40px; }

        .cc-form-heading { font-family: 'Cormorant Garamond', serif; font-size: 24px; margin-bottom: 32px; color: #111; }

        .cc-field { position: relative; margin-bottom: 24px; }
        .cc-label { display: block; font-size: 11px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em; color: #888; margin-bottom: 8px; transition: 0.2s; }
        .cc-focused .cc-label { color: #c41e3a; }

        .cc-input {
          width: 100%; padding: 12px 14px; background: #fcfcfc; border: 1px solid #ececec;
          border-radius: 2px; font-size: 14px; color: #222; outline: none; transition: 0.2s;
        }
        .cc-input:focus { border-color: #c41e3a; background: #fff; }

        .cc-input-bar { position: absolute; bottom: 0; left: 0; width: 0; height: 2px; background: #c41e3a; transition: 0.3s ease; }
        .cc-focused .cc-input-bar { width: 100%; }

        .cc-submit-btn {
          width: 100%; background: #111; color: #fff; border: none; padding: 16px;
          font-size: 12px; font-weight: 600; letter-spacing: 0.15em; text-transform: uppercase;
          cursor: pointer; transition: 0.3s ease; border-radius: 2px; margin-top: 10px;
        }
        .cc-submit-btn:hover { background: #c41e3a; transform: translateY(-2px); }
        .cc-submit-btn:disabled { opacity: 0.6; cursor: not-allowed; }

        .cc-social-wrap { margin-top: auto; padding-top: 30px; border-top: 1px solid #2a2a2a; }
        .cc-social-label { font-size: 10px; color: #555; text-transform: uppercase; letter-spacing: 0.1em; margin-bottom: 12px; display: block; }
        .cc-status-indicator { display: flex; align-items: center; gap: 10px; }
        
        .cc-pulse-dot {
          width: 8px; height: 8px; background: #22c55e; border-radius: 50%;
          animation: cc-pulse 2s infinite;
        }
        @keyframes cc-pulse {
          0% { box-shadow: 0 0 0 0px rgba(34, 197, 94, 0.7); }
          70% { box-shadow: 0 0 0 10px rgba(34, 197, 94, 0); }
          100% { box-shadow: 0 0 0 0px rgba(34, 197, 94, 0); }
        }

        .cc-dot { width: 3px; height: 3px; border-radius: 50%; background: #fff; }
        .cc-left-pattern { position: absolute; bottom: 24px; right: 24px; display: grid; grid-template-columns: repeat(5, 8px); gap: 6px; opacity: 0.12; }

        .cc-success { display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; height: 100%; }
        .cc-success-icon { width: 64px; height: 64px; background: #c41e3a; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin-bottom: 16px; }
        .cc-success-title { font-family: 'Cormorant Garamond', serif; font-size: 24px; margin-bottom: 8px; }
        .cc-success-text { color: #666; font-size: 14px; }

        .cc-spinner {
          width: 18px; height: 18px; border: 2px solid rgba(255,255,255,0.3);
          border-top-color: #fff; border-radius: 50%; animation: cc-spin 0.8s linear infinite;
          display: inline-block;
        }
        @keyframes cc-spin { to { transform: rotate(360deg); } }
        
        .cc-error-message {
          background: #fee2e2;
          border-left: 3px solid #c41e3a;
          padding: 12px 16px;
          margin-bottom: 24px;
          border-radius: 4px;
          font-size: 13px;
          color: #c41e3a;
        }
      `}</style>
    </section>
  );
}