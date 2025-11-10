import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

export default function Home() {
    const [products, setProducts] = useState([]);

    useEffect(() => {
        axios.get("http://localhost:5000/api/products")
            .then(res => setProducts(res.data))
            .catch(err => console.error(err));
    }, []);

    return (
        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-6">
            {products.map(p => (
                <div key={p._id} className="bg-white shadow rounded-lg overflow-hidden hover:shadow-lg transition">
                    <img src={p.image} alt={p.name} className="w-full h-48 object-cover" />
                    <div className="p-4">
                        <h3 className="text-lg font-semibold">{p.name}</h3>
                        <p className="text-gray-600 mt-1">${p.price}</p>
                        <Link
                            to={`/product/${p._id}`}
                            className="inline-block mt-3 text-indigo-600 hover:underline"
                        >
                            View Details
                        </Link>
                    </div>
                </div>
            ))}
        </div>
    );
}
