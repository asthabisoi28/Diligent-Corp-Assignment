import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

export default function ProductDetail() {
    const { id } = useParams();
    const [product, setProduct] = useState(null);

    useEffect(() => {
        axios.get(`http://localhost:5000/api/products/${id}`)
            .then(res => setProduct(res.data))
            .catch(err => console.error(err));
    }, [id]);

    if (!product) return <div>Loading...</div>;

    return (
        <div className="max-w-4xl mx-auto mt-8 bg-white shadow rounded-lg p-6">
            <div className="grid md:grid-cols-2 gap-6">
                <img src={product.image} alt={product.name} className="w-full h-80 object-cover rounded" />
                <div>
                    <h1 className="text-2xl font-bold">{product.name}</h1>
                    <p className="text-gray-600 mt-2">{product.description}</p>
                    <p className="text-xl mt-4 font-semibold text-indigo-600">${product.price}</p>
                    <button
                        onClick={async () => {
                            try {
                                await axios.post('http://localhost:5000/api/cart', { productId: product._id, quantity: 1 });
                                alert('Added to cart');
                            } catch (e) {
                                console.error(e);
                                alert('Failed to add to cart');
                            }
                        }}
                        className="mt-4 bg-indigo-600 text-white px-6 py-2 rounded hover:bg-indigo-700"
                    >
                        Add to Cart
                    </button>
                </div>
            </div>
        </div>
    );
}
