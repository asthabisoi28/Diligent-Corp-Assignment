import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 backdrop-blur supports-[backdrop-filter]:bg-white/60 bg-white/80 border-b border-gray-100">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-tr from-indigo-600 to-violet-500 text-white font-semibold shadow-sm">SE</span>
          <span className="text-xl font-semibold tracking-tight text-gray-900">ShopEase</span>
        </Link>
        <div className="flex items-center gap-6">
          <Link to="/" className="text-gray-700 hover:text-indigo-600 font-medium transition-colors">Home</Link>
          <Link to="/cart" className="inline-flex items-center gap-2 text-gray-700 hover:text-indigo-600 font-medium transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5"><path d="M2.25 3a.75.75 0 000 1.5h1.386c.17 0 .318.114.36.279l.318 1.272 1.357 5.428A3.75 3.75 0 009.323 15h6.927a3.75 3.75 0 003.652-2.75l1.433-5.373A.75.75 0 0020.61 6H5.799l-.2-.8A1.86 1.86 0 003.636 3H2.25zM9 20.25a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zm10.5 0a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z"/></svg>
            Cart
          </Link>
        </div>
      </nav>
    </header>
  );
}
