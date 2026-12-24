function Header() {
  return (
    <header className="border-t-4 border-t-blue-600 border-b border-b-slate-200 bg-white">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-4 sm:px-6">
        <div className="flex items-center gap-3">
          <svg viewBox="0 0 32 32" className="h-10 w-10 shrink-0" aria-hidden="true">
            <rect width="32" height="32" rx="7" fill="#2563eb" />
            <path
              d="M8 17l5 5 11-12"
              fill="none"
              stroke="white"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <div>
            <h1 className="text-2xl font-bold leading-tight text-slate-900">
              File<span className="text-blue-600">Sure</span>
            </h1>
            <p className="text-xs text-slate-500 sm:text-sm">
              Corporate Identifier Validation
            </p>
          </div>
        </div>

        <span className="hidden shrink-0 rounded-full bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700 sm:inline-block">
          CIN &amp; LLPIN Checker
        </span>
      </div>
    </header>
  );
}

export default Header;