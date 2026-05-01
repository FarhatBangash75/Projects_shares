

export const Input = ({ label, type = "text", value, onChange, required, id }) => (
  <div className="mb-4 ">
    <label htmlFor={id} className="block text-[13px] text-gray-700 mb-1">
      {label}{required && <span className="text-red-600 ml-0.5">*</span>}
    </label>
    <input
      id={id}
      type={type}
      value={value}
      onChange={onChange}
      className="w-full border border-gray-300 rounded-sm px-3 py-[9px] text-[13px] text-gray-800
        focus:outline-none focus:ring-1 focus:ring-red-700 focus:border-red-700 transition bg-white"
    />
  </div>
);
