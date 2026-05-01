const Hero = ({ title = "My account", breadcrumb = "My account" }) => {
  return (
    <div
      className="relative w-full overflow-hidden flex flex-col items-center justify-center"
      style={{
        minHeight: "230px",
        background: "linear-gradient(to right, #1a1a1a 0%, #2b2b2b 50%, #1a1a1a 100%)",
      }}
    >
      {/* this is the edge */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 0% 50%, rgba(10,10,10,0.7) 0%, transparent 45%), radial-gradient(ellipse at 100% 50%, rgba(10,10,10,0.7) 0%, transparent 45%)",
        }}
      />

      {/* background of the hero  */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 1440 230"
        preserveAspectRatio="xMidYMid slice"
      >
        {/* thick bottom smoke band */}
        <path
          d="M-200,195 C100,110 300,230 600,155 C850,85 1050,210 1350,130 C1430,105 1480,135 1640,115"
          fill="none"
          stroke="rgba(255,255,255,0.06)"
          strokeWidth="70"
        />
        {/* mid wave */}
        <path
          d="M-200,165 C120,75 340,205 650,128 C900,58 1100,188 1380,112 C1420,98 1460,118 1640,100"
          fill="none"
          stroke="rgba(255,255,255,0.055)"
          strokeWidth="40"
        />
        {/* upper wave */}
        <path
          d="M-200,135 C150,50 380,175 690,102 C930,38 1120,162 1400,90 C1430,80 1460,100 1640,84"
          fill="none"
          stroke="rgba(255,255,255,0.04)"
          strokeWidth="22"
        />
        {/* thin top line */}
        <path
          d="M-200,108 C180,30 420,148 720,80 C950,22 1140,140 1415,68 C1438,62 1462,80 1640,66"
          fill="none"
          stroke="rgba(255,255,255,0.03)"
          strokeWidth="10"
        />
        {/* red accent line */}
        <path
          d="M-200,182 C130,100 360,215 660,142 C900,75 1100,198 1370,120 C1415,104 1450,126 1640,108"
          fill="none"
          stroke="rgba(185,28,28,0.3)"
          strokeWidth="3.5"
        />
        {/* second thinner red */}
        <path
          d="M-200,158 C150,78 390,188 685,118 C912,55 1108,172 1376,98 C1418,84 1452,104 1640,88"
          fill="none"
          stroke="rgba(185,28,28,0.15)"
          strokeWidth="1.5"
        />
      </svg>

     {/* text content */}
      <div className="relative z-10 text-center px-4 py-16 md:py-[72px]">
        <h1 className="text-[2.6rem] md:text-[3.2rem] font-bold text-white leading-tight mb-3"
          style={{ fontFamily: "inherit", letterSpacing: "0.01em" }}
        >
          {title}
        </h1>
        <nav className="flex items-center justify-center gap-2 text-[13px]">
          <a href="/" className="text-gray-400 hover:text-white transition-colors duration-150">
            Home
          </a>
          <span className="text-gray-500">/</span>
          <span className="text-gray-300 font-medium">{breadcrumb}</span>
        </nav>
      </div>
    </div>
  );
};

export default Hero;
