function Header() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            File<span className="text-blue-600">Sure</span>
          </h1>
          <p className="text-xs text-slate-500">
            Corporate Identifier Validation
          </p>
        </div>

        <div className="rounded-full bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700">
          CIN & LLPIN Checker
        </div>
      </div>
    </header>
  );
}

export default Header;