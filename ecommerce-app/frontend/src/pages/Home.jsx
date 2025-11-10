import { useEffect, useState } from "react";
import { api } from "../lib/api";
import { Link } from "react-router-dom";

export default function Home() {
    const [products, setProducts] = useState([]);

    useEffect(() => {
        api.get("/api/products")
            .then(res => setProducts(res.data))
            .catch(err => console.error(err));
    }, []);

    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api.get("/api/products")
            .then(res => setProducts(res.data))
            .catch(err => console.error(err))
            .finally(() => setLoading(false));
    }, []);

    return (
        <div className="space-y-10 mt-6">
            <section className="relative overflow-hidden rounded-2xl bg-gradient-to-tr from-indigo-600 to-violet-600 px-6 py-12 text-white shadow-sm">
                <div className="max-w-2xl">
                    <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">Discover products you’ll love</h1>
                    <p className="mt-3 text-white/90">Curated electronics and essentials with clean design and fair prices.</p>
                    <Link to="/" className="inline-flex mt-6 items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-indigo-700 font-semibold shadow-sm hover:bg-white/90">
                        Shop now
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4"><path strokeLinecap="round" strokeLinejoin="round" d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3" /></svg>
                    </Link>
                </div>
                <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/10 blur-2xl" />
                <div className="absolute -right-10 bottom-0 h-40 w-40 rounded-full bg-white/10 blur-2xl" />
            </section>

            <section>
                <h2 className="text-xl font-semibold tracking-tight text-gray-900">Featured</h2>
                {loading ? (
                    <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-4">
                        {Array.from({ length: 8 }).map((_, i) => (
                            <div key={i} className="animate-pulse bg-white rounded-2xl h-72 shadow-sm ring-1 ring-gray-100" />
                        ))}
                    </div>
                ) : (
                    <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-4">
                        {products.map(p => (
                            <Link key={p._id} to={`/product/${p._id}`} className="group block bg-white rounded-2xl shadow-sm ring-1 ring-gray-100 overflow-hidden hover:shadow-md transition-shadow">
                                <div className="aspect-[4/3] overflow-hidden">
                                    <img src={p.image} alt={p.name} className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105" />
                                </div>
                                <div className="p-4">
                                    <div className="flex items-start justify-between gap-2">
                                        <h3 className="text-base font-semibold text-gray-900 leading-tight line-clamp-2">{p.name}</h3>
                                        <span className="shrink-0 rounded-full bg-indigo-50 text-indigo-700 text-sm font-semibold px-2 py-1">${p.price}</span>
                                    </div>
                                    <p className="mt-1 text-gray-500 text-sm line-clamp-2">{p.description}</p>
                                    <span className="inline-flex items-center gap-1 text-indigo-600 font-medium mt-3">
                                        View details
                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4"><path d="M19.5 12a7.5 7.5 0 10-15 0 7.5 7.5 0 0015 0zm-7.5 3.75a.75.75 0 01-.75-.75V9.31a.75.75 0 111.5 0v5.69a.75.75 0 01-.75.75zm0-9a.75.75 0 100 1.5.75.75 0 000-1.5z" /></svg>
                                    </span>
                                </div>
                            </Link>
                        ))}
                    </div>
                )}
            </section>
        </div>
    );
}
