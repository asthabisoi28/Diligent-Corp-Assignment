import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { api } from "../lib/api";

export default function ProductDetail() {
    const { id } = useParams();
    const [product, setProduct] = useState(null);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        (async () => {
            try {
                setLoading(true);
                const res = await api.get(`/api/products/${id}`);
                setProduct(res.data);
            } catch (err) {
                console.error(err);
                setError("Failed to load product");
            } finally {
                setLoading(false);
            }
        })();
    }, [id]);

    if (loading) return <div className="max-w-4xl mx-auto mt-8">Loading...</div>;
    if (error) return <div className="max-w-4xl mx-auto mt-8 text-red-600">{error}</div>;
    if (!product) return <div className="max-w-4xl mx-auto mt-8">Product not found</div>;

    return (
        <div className="max-w-5xl mx-auto mt-10">
            <div className="grid md:grid-cols-2 gap-8 bg-white rounded-2xl shadow-sm ring-1 ring-gray-100 overflow-hidden">
                <img src={product.image} alt={product.name} className="w-full h-96 object-cover" />
                <div className="p-6">
                    <h1 className="text-3xl font-bold tracking-tight text-gray-900">{product.name}</h1>
                    <p className="text-gray-600 mt-3 leading-relaxed">{product.description}</p>
                    <p className="text-2xl mt-6 font-semibold text-indigo-600">${product.price}</p>
                    <div className="mt-6 flex gap-3">
                        <button
                            onClick={async () => {
                                try {
                                    await api.post('/api/cart', { productId: product._id, quantity: 1 });
                                    alert('Added to cart');
                                } catch (e) {
                                    console.error(e);
                                    alert('Failed to add to cart');
                                }
                            }}
                            className="inline-flex items-center justify-center rounded-lg bg-indigo-600 px-6 py-2.5 text-white font-medium shadow-sm hover:bg-indigo-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                        >
                            Add to Cart
                        </button>
                        <a href="/cart" className="inline-flex items-center justify-center rounded-lg border border-gray-300 px-6 py-2.5 text-gray-800 font-medium hover:bg-gray-50">View Cart</a>
                    </div>
                </div>
            </div>
        </div>
    );
}
