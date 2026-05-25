import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/api';
import ProductCard from '../components/ProductCard';
import Loader from '../components/Loader';
import Message from '../components/Message';

export default function HomePage() {
  const [featured, setFeatured] = useState([]);
  const [latest, setLatest] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        const [f, l] = await Promise.all([
          api.get('/api/products/featured'),
          api.get('/api/products?pageSize=8&sort=newest'),
        ]);
        setFeatured(f.data);
        setLatest(l.data.products);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  return (
    <div className="space-y-12">
      <section className="overflow-hidden rounded-3xl bg-gradient-to-br from-brand-600 to-brand-800 text-white">
        <div className="grid items-center gap-6 px-6 py-10 md:grid-cols-2 md:px-10 md:py-14">
          <div>
            <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-semibold uppercase tracking-wider">
              Summer Sale
            </span>
            <h1 className="mt-4 text-3xl font-extrabold leading-tight md:text-5xl">
              Discover Premium Products at Unbeatable Prices
            </h1>
            <p className="mt-3 max-w-md text-white/85">
              Shop the latest tech, fashion, and home essentials with fast
              shipping and a 30-day money-back guarantee.
            </p>
            <div className="mt-6 flex gap-3">
              <Link
                to="/products"
                className="rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-brand-700 hover:bg-gray-100"
              >
                Shop now
              </Link>
              <Link
                to="/products?sort=rating_desc"
                className="rounded-lg border border-white/40 px-5 py-2.5 text-sm font-semibold hover:bg-white/10"
              >
                Top rated
              </Link>
            </div>
          </div>
          <div className="hidden md:block">
            <img
              src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800"
              alt="Hero"
              className="ml-auto h-72 w-full max-w-md rounded-2xl object-cover shadow-2xl"
            />
          </div>
        </div>
      </section>

      {loading ? (
        <Loader />
      ) : error ? (
        <Message variant="error">{error}</Message>
      ) : (
        <>
          <section>
            <div className="mb-4 flex items-end justify-between">
              <div>
                <h2 className="text-2xl font-bold">Featured Products</h2>
                <p className="text-sm text-gray-500">
                  Hand-picked favorites you might love
                </p>
              </div>
              <Link
                to="/products"
                className="text-sm font-semibold text-brand-600 hover:underline"
              >
                See all
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              {featured.map((p) => (
                <ProductCard key={p._id} product={p} />
              ))}
            </div>
          </section>

          <section>
            <div className="mb-4 flex items-end justify-between">
              <div>
                <h2 className="text-2xl font-bold">New Arrivals</h2>
                <p className="text-sm text-gray-500">
                  Fresh additions to the store
                </p>
              </div>
              <Link
                to="/products?sort=newest"
                className="text-sm font-semibold text-brand-600 hover:underline"
              >
                See all
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              {latest.map((p) => (
                <ProductCard key={p._id} product={p} />
              ))}
            </div>
          </section>
        </>
      )}
    </div>
  );
}
