const AlertIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
    strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 flex-shrink-0 mt-0.5">
    <path strokeLinecap="round" strokeLinejoin="round"
      d="M11.25 11.25l.041-.02a.75.75 0 011.063.852l-.708 2.836a.75.75 0 001.063.853l.041-.021M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9-3.75h.008v.008H12V8.25z" />
  </svg>
);

export const ErrorBanner = ({ message }) => (
  <div className="flex items-start gap-3 mt-5 bg-amber-100 border border-amber-300 text-amber-800 rounded px-4 py-3 text-sm mb-8 mx-4 sm:mx-8 md:mx-14">
    <AlertIcon />
    <span><strong>Error:&nbsp;</strong>{message}</span>
  </div>
);