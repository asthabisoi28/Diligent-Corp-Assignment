import { useEffect, useState } from 'react';
import axios from 'axios';

export default function Cart() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = async () => {
    try {
      setLoading(true);
      const res = await axios.get('http://localhost:5000/api/cart');
      setItems(res.data);
    } catch (e) {
      console.error(e);
      setError('Failed to load cart');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const removeItem = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/cart/${id}`);
      setItems((prev) => prev.filter((i) => i._id !== id));
    } catch (e) {
      console.error(e);
      alert('Failed to remove item');
    }
  };

  if (loading) return <div className="max-w-3xl mx-auto mt-10">Loading...</div>;
  if (error) return <div className="max-w-3xl mx-auto mt-10 text-red-600">{error}</div>;

  if (items.length === 0) {
    return (
      <div className="max-w-3xl mx-auto mt-10 text-center">
        <h2 className="text-2xl font-bold mb-4">Your Cart</h2>
        <p className="text-gray-600">Your cart is empty.</p>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto mt-10">
      <h2 className="text-2xl font-bold mb-6">Your Cart</h2>
      <ul className="space-y-4">
        {items.map((item) => (
          <li key={item._id} className="bg-white shadow p-4 rounded flex items-center justify-between">
            <div className="flex items-center gap-4">
              {item.productId?.image && (
                <img src={item.productId.image} alt={item.productId?.name} className="w-16 h-16 object-cover rounded" />
              )}
              <div>
                <div className="font-semibold">{item.productId?.name || 'Unknown Product'}</div>
                <div className="text-gray-600 text-sm">Qty: {item.quantity}</div>
              </div>
            </div>
            <button
              onClick={() => removeItem(item._id)}
              className="text-red-600 hover:text-red-700"
            >
              Remove
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
