import { useEffect, useState } from 'react';
import { api } from "../lib/api";

export default function Cart() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = async () => {
    try {
      setLoading(true);
      const res = await api.get('/api/cart');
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
      await api.delete(`/api/cart/${id}`);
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
      <div className="max-w-5xl mx-auto mt-12 text-center">
        <h2 className="text-2xl font-bold mb-3">Your Cart</h2>
        <p className="text-gray-600">Your cart is empty.</p>
      </div>
    );
  }

  const subtotal = items.reduce((s, i) => s + (Number(i.productId?.price || 0) * Number(i.quantity || 0)), 0);

  return (
    <div className="max-w-5xl mx-auto mt-10 grid md:grid-cols-3 gap-8">
      <div className="md:col-span-2">
        <h2 className="text-2xl font-bold mb-6">Your Cart</h2>
        <ul className="space-y-4">
          {items.map((item) => (
            <li key={item._id} className="bg-white rounded-2xl p-4 shadow-sm ring-1 ring-gray-100 flex items-center justify-between">
              <div className="flex items-center gap-4">
                {item.productId?.image && (
                  <img src={item.productId.image} alt={item.productId?.name} className="w-16 h-16 object-cover rounded" />
                )}
                <div>
                  <div className="font-semibold text-gray-900">{item.productId?.name || 'Unknown Product'}</div>
                  <div className="text-gray-600 text-sm">Qty: {item.quantity}</div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="text-gray-900 font-semibold">${(Number(item.productId?.price || 0) * Number(item.quantity || 0)).toFixed(2)}</div>
                <button
                  onClick={() => removeItem(item._id)}
                  className="inline-flex items-center gap-1 text-red-600 hover:text-red-700"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4"><path d="M6 7.5A.75.75 0 016.75 6.75h10.5a.75.75 0 010 1.5H6.75A.75.75 0 016 7.5zM9 9.75a.75.75 0 01.75.75v7.5a.75.75 0 01-1.5 0v-7.5A.75.75 0 019 9.75zm6 0a.75.75 0 01.75.75v7.5a.75.75 0 01-1.5 0v-7.5a.75.75 0 01.75-.75z"/></svg>
                  Remove
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <aside className="bg-white rounded-2xl p-6 shadow-sm ring-1 ring-gray-100 h-fit">
        <h3 className="text-lg font-semibold mb-4">Order Summary</h3>
        <div className="flex items-center justify-between text-gray-700">
          <span>Subtotal</span>
          <span className="font-semibold">${subtotal.toFixed(2)}</span>
        </div>
        <div className="mt-6">
          <button className="w-full inline-flex items-center justify-center rounded-lg bg-indigo-600 px-5 py-2.5 text-white font-medium shadow-sm hover:bg-indigo-700">
            Checkout
          </button>
        </div>
      </aside>
    </div>
  );
}
