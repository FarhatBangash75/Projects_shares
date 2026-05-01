
import { useState } from "react";
import Hero from "../Components/Auth/Hero";
import { useNavigate } from "react-router-dom";
import { Input } from "../Components/Auth/input";
import { ErrorBanner } from "../Components/Auth/ErrorBanner";

const RedBtn = ({ children, type = "button", onClick }) => (
  <button
    type={type}
    onClick={onClick}
    className="w-full bg-red-700 hover:bg-red-800 active:bg-red-900 text-white
      text-[12px] font-bold uppercase tracking-widest py-[11px] rounded-sm transition-colors duration-150"
  >
    {children}
  </button>
);
export const ForgotPage = () => {
  const [value, setValue] = useState("");
  const [email, setEmail]       = useState("");
  const [sent, setSent]   = useState(false);
  const [error , setError] = useState(false)
  const navigate = useNavigate()

 const handleSubmit = (e) => {
  e.preventDefault();

  if (!email) {
    setError("Please fill in all required fields.");
    return; 
  }
  setError("");
  setSent(true);

  alert("Logging in as " + email);
};


  if (sent) {
    return (
      <div>
        <Hero title="My account" breadcrumb="My account" />
        <div className="flex flex-col items-center justify-center py-20 px-4">
          <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center mb-5">
            <svg className="w-7 h-7 text-green-600" fill="none" viewBox="0 0 24 24"
              strokeWidth={2} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
            </svg>
          </div>
          <p className="text-[13px] text-gray-600 mb-5 text-center">
            Password reset link has been sent to your email.
          </p>
          <button
            onClick={()=>navigate("/login")}
            className="text-[13px] text-red-700 hover:underline"
          >
            ← Back to Login
          </button>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Hero */}
      <Hero title="My account" breadcrumb="My account" />

      {error && <ErrorBanner  message={error}/>}

      {/* Centered narrow form — matches image exactly */}
      <div className="w-full max-w-[420px] mx-auto px-4 py-14 md:py-20">

        {/* Top horizontal rule */}
        <hr className="border-gray-200 mb-6" />

        {/* Description text */}
        <p className="text-[13px] text-gray-500 leading-[1.65] mb-0">
          Lost your password? Please enter your username or email address.
        </p>
        <p className="text-[13px] text-gray-500 leading-[1.65] mb-0">
          You will receive a link to create a new password via email.
        </p>

        {/* Bottom horizontal rule */}
        <hr className="border-gray-200 mt-6 mb-7" />

        {/* Form */}
        <form onSubmit={handleSubmit} noValidate className="flex flex-col justify-center" >
          <Input
            label="Username or email"
            id="forgot-input"
            type="text"
            value={value}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <RedBtn type="submit">Reset Password</RedBtn>
          <button
            onClick={()=>navigate("/login")}
            className="text-[13px] text-red-700 hover:underline  mt-5"
          >
            ← Back to Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default ForgotPage;
