import { Link } from "react-router-dom";

const STEPS = [
  { name: "SHOPPING CART", path: "/cart" },
  { name: "CHECKOUT", path: "/checkout" },
  { name: "ORDER COMPLETE", path: "/order-complete" },
];

export default function CheckoutHero({ activeStep = 1 }) {
  return (
    <div
      className="relative w-full overflow-hidden flex flex-col items-center justify-center"
      style={{
        minHeight: "230px",
        background:
          "linear-gradient(to right, #1a1a1a 0%, #2b2b2b 50%, #1a1a1a 100%)",
      }}
    >
      {/* vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 0% 50%, rgba(10,10,10,0.7) 0%, transparent 45%), radial-gradient(ellipse at 100% 50%, rgba(10,10,10,0.7) 0%, transparent 45%)",
        }}
      />

      {/* background waves */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none"
        viewBox="0 0 1440 230"
        preserveAspectRatio="xMidYMid slice"
      >
        <path
          d="M-200,195 C100,110 300,230 600,155 C850,85 1050,210 1350,130"
          fill="none"
          stroke="rgba(255,255,255,0.06)"
          strokeWidth="70"
        />

        <path
          d="M-200,165 C120,75 340,205 650,128 C900,58 1100,188 1380,112"
          fill="none"
          stroke="rgba(255,255,255,0.055)"
          strokeWidth="40"
        />

        <path
          d="M-200,135 C150,50 380,175 690,102 C930,38 1120,162 1400,90"
          fill="none"
          stroke="rgba(255,255,255,0.04)"
          strokeWidth="22"
        />

        <path
          d="M-200,108 C180,30 420,148 720,80 C950,22 1140,140 1415,68"
          fill="none"
          stroke="rgba(255,255,255,0.03)"
          strokeWidth="10"
        />

        {/* red accent */}
        <path
          d="M-200,182 C130,100 360,215 660,142 C900,75 1100,198 1370,120"
          fill="none"
          stroke="rgba(185,28,28,0.3)"
          strokeWidth="3.5"
        />

        <path
          d="M-200,158 C150,78 390,188 685,118 C912,55 1108,172 1376,98"
          fill="none"
          stroke="rgba(185,28,28,0.15)"
          strokeWidth="1.5"
        />
      </svg>

 {/* steps */}
<div className="relative z-10 flex items-center justify-center py-14 px-6">
{/* mobile */}
  <div className="md:hidden">
    <span className="text-lg font-semibold tracking-widest text-white border-b-2 border-red-600 pb-1">
      {STEPS[activeStep].name}
    </span>
  </div>

{/* desktop */}
  <div className="hidden md:flex items-center">
    {STEPS.map((step, index) => {
      const isActive = index === activeStep;

      return (
        <div key={step.name} className="flex items-center">

          <Link
            to={step.path}
            className={`
              text-sm lg:text-base font-semibold tracking-widest
              transition-all duration-200 pb-1
              ${
                isActive
                  ? "text-white border-b-2 border-red-600"
                  : "text-gray-500 hover:text-gray-300"
              }
            `}
          >
            {step.name}
          </Link>

          {index < STEPS.length - 1 && (
            <span className="mx-4 lg:mx-5 text-gray-600 text-lg">→</span>
          )}
        </div>
      );
    })}
  </div>

    </div>
 </div>
  );
}