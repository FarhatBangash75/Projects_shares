import { Link } from "react-router-dom";

function Logo() {
  return (
    <Link to="/" className="flex items-center gap-1.5 select-none shrink-0">
      <span
        className="text-[32px] font-black leading-none tracking-tight"
        style={{ fontFamily: "Georgia, serif" }}
      >
        <span className="text-red-600">K</span>
        <span className="text-red-600 italic">K</span>
      </span>
      <span className="flex flex-col leading-tight">
        <span className="text-[8px] uppercase tracking-widest text-gray-400 font-semibold">by</span>
        <span className="text-[11px] uppercase tracking-[0.15em] font-bold text-gray-800">Karan Khan</span>
      </span>
    </Link>
  );
}


export default Logo