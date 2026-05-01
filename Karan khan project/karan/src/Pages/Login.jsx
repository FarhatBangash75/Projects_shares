import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../Context/AuthContext";
import Hero from "../Components/Auth/Hero";
import { Input } from "../Components/Auth/input";
import { ErrorBanner } from "../Components/Auth/ErrorBanner";

const AlertIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
    strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 flex-shrink-0 mt-0.5">
    <path strokeLinecap="round" strokeLinejoin="round"
      d="M11.25 11.25l.041-.02a.75.75 0 011.063.852l-.708 2.836a.75.75 0 001.063.853l.041-.021M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9-3.75h.008v.008H12V8.25z" />
  </svg>
);

const EyeIcon = ({ open }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
    strokeWidth={1.5} stroke="currentColor" className="w-[18px] h-[18px] text-gray-400">
    {open ? (
      <>
        <path strokeLinecap="round" strokeLinejoin="round"
          d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.964-7.178z" />
        <path strokeLinecap="round" strokeLinejoin="round"
          d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </>
    ) : (
      <>
        <path strokeLinecap="round" strokeLinejoin="round"
          d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88" />
      </>
    )}
  </svg>
);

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


export const LoginPage = () => {
  const [email, setEmail]       = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow]         = useState(false);
  const [remember, setRemember] = useState(false);
  const [error, setError]       = useState("");

  const { login } = useAuth();                
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || "/";

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email || !password) {
      setError("Please fill in all required fields.");
      return;
    }

    setError("");
    const userData = { email, name: "Demo User" };
    login(userData);
    navigate(from, { replace: true });
  };

  return (
    <div>
      {/* Hero */}
      <Hero title="My account" breadcrumb="My account" />

      {/* Error banner */}
      {error && <ErrorBanner message={error} />}
      <div className="flex flex-col md:flex-row divide-y md:divide-y-0 md:divide-x divide-gray-200
        px-4 sm:px-8 md:px-14 py-10 md:py-16 gap-0">

        {/* left side  */}
        <div className="w-full md:w-1/2 pb-10 md:pb-0 md:pr-16">
          <h2 className="text-[15px] font-extrabold uppercase tracking-[0.18em] text-gray-900 mb-6">
            Login
          </h2>

          <form onSubmit={handleSubmit} noValidate>
            <Input
              label="Username or email address"
              id="login-email"
              type="text"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <Input
              label="Password"
              id="login-pass"
              type={show ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              rightEl={
                <span onClick={() => setShow(!show)}>
                  <EyeIcon open={show} />
                </span>
              }
            />

            <RedBtn type="submit">Log In</RedBtn>

            {/* Remember me + Lost password row */}
            <div className="flex items-center justify-between mt-4">
              <label className="flex items-center gap-2 text-[13px] text-gray-600 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                  className="w-[14px] h-[14px] accent-red-700 cursor-pointer"
                />
                Remember me
              </label>
              <button
                type="button"
                onClick={()=>navigate("/forgot")}
                className="text-[13px] text-red-700 hover:underline"
              >
                Lost your password?
              </button>
            </div>
          </form>
        </div>
         {/* right side  */}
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
          <OutlineBtn onClick={()=>navigate("/register")}>REGISTER</OutlineBtn>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;