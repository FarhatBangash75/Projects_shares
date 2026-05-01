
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

const OutlineBtn = ({ children, onClick }) => (
  <button
    onClick={onClick}
    className="px-6 py-[7px] border border-gray-400 bg-white hover:bg-gray-50
      text-[12px] font-semibold tracking-wider text-gray-700 rounded-sm transition-colors duration-150"
  >
    {children}
  </button>
);

export const RegisterPage = () => {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) {
      setError("Please enter your email address.");
      return;
    }
    setError("");
    alert("Registration link sent to " + email);
  };

  return (
    <div>
      {/* Hero */}
      <Hero title="My account" breadcrumb="My account" />
      {error && <ErrorBanner message={error} />}
      <div className="flex flex-col md:flex-row divide-y md:divide-y-0 md:divide-x divide-gray-200
        px-4 sm:px-8 md:px-14 py-10 md:py-16 gap-0">
        <div className="w-full md:w-1/2 pb-10 md:pb-0 md:pr-16">
          <h2 className="text-[15px] font-extrabold uppercase tracking-[0.18em] text-gray-900 mb-6">
            Register
          </h2>

          <form onSubmit={handleSubmit} noValidate>
            <Input
              label="Email address"
              id="reg-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <p className="text-[12px] text-gray-500 leading-relaxed mb-2">
              A link to set a new password will be sent to your email address.
            </p>
            <p className="text-[12px] text-gray-500 leading-relaxed mb-6">
              Your personal data will be used to support your experience throughout this
              website, to manage access to your account, and for other purposes described
              in our{" "}
              <a href="#" className="font-semibold text-gray-700 hover:underline">
                privacy policy
              </a>
              .
            </p>

            <RedBtn type="submit">Register</RedBtn>
          </form>
        </div>
        <div className="w-full md:w-1/2 pt-10 md:pt-0 md:pl-16 flex flex-col items-center text-center">
          <h2 className="text-[15px] font-extrabold uppercase tracking-[0.18em] text-gray-900 mb-6">
            Login
          </h2>
          <p className="text-[13px] text-gray-600 leading-relaxed mb-8 max-w-[320px]">
            Registering for this site allows you to access your order status and history.
            Just fill in the fields below, and we'll get a new account set up for you in no
            time. We will only ask you for information necessary to make the purchase process
            faster and easier.
          </p>
          <OutlineBtn onClick={()=>navigate("/login")}>LOGIN</OutlineBtn>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
