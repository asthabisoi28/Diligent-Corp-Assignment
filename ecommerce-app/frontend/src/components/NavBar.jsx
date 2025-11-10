import { Link } from "react-router-dom";

export default function Navbar() {
    return (
        <nav className="bg-white shadow-md">
            <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
                <Link to="/" className="text-2xl font-bold text-indigo-600">
                    ShopEase
                </Link>
                <div className="space-x-6">
                    <Link to="/" className="text-gray-700 hover:text-indigo-600">
                        Home
                    </Link>
                    <Link to="/cart" className="text-gray-700 hover:text-indigo-600">
                        Cart
                    </Link>
                </div>
            </div>
        </nav>
    );
}
