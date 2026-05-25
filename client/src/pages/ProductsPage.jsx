import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import api from '../utils/api';
import ProductCard from '../components/ProductCard';
import Loader from '../components/Loader';
import Message from '../components/Message';

export default function ProductsPage() {
  const [params, setParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [pages, setPages] = useState(1);
  const [filters, setFilters] = useState({ categories: [], brands: [] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const query = useMemo(() => Object.fromEntries(params.entries()), [params]);
  const page = Number(query.pageNumber) || 1;

  const setParam = (key, value) => {
    const next = new URLSearchParams(params);
    if (value === '' || value == null || value === 'All') next.delete(key);
    else next.set(key, value);
    if (key !== 'pageNumber') next.delete('pageNumber');
    setParams(next);
  };

  useEffect(() => {
    (async () => {
      try {
        const { data } = await api.get('/api/products/filters');
        setFilters(data);
      } catch (_) {}
    })();
  }, []);

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        const { data } = await api.get('/api/products', { params: query });
        setProducts(data.products);
        setPages(data.pages);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    })();
  }, [params]);

  return (
    <div className="grid gap-6 md:grid-cols-[260px_1fr]">
      <aside className="card sticky top-20 h-fit p-5">
        <h3 className="mb-4 text-sm font-bold uppercase tracking-wide text-gray-700">
          Filters
        </h3>

        <div className="mb-4">
          <label className="label">Category</label>
          <select
            className="input"
            value={query.category || 'All'}
            onChange={(e) => setParam('category', e.target.value)}
          >
            <option>All</option>
            {filters.categories.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </div>

        <div className="mb-4">
          <label className="label">Brand</label>
          <select
            className="input"
            value={query.brand || 'All'}
            onChange={(e) => setParam('brand', e.target.value)}
          >
            <option>All</option>
            {filters.brands.map((b) => (
              <option key={b}>{b}</option>
            ))}
          </select>
        </div>

        <div className="mb-4 grid grid-cols-2 gap-2">
          <div>
            <label className="label">Min $</label>
            <input
              type="number"
              className="input"
              value={query.minPrice || ''}
              onChange={(e) => setParam('minPrice', e.target.value)}
            />
          </div>
          <div>
            <label className="label">Max $</label>
            <input
              type="number"
              className="input"
              value={query.maxPrice || ''}
              onChange={(e) => setParam('maxPrice', e.target.value)}
            />
          </div>
        </div>

        <div className="mb-4">
          <label className="label">Min Rating</label>
          <select
            className="input"
            value={query.minRating || ''}
            onChange={(e) => setParam('minRating', e.target.value)}
          >
            <option value="">Any</option>
            <option value="4">4 stars & up</option>
            <option value="3">3 stars & up</option>
            <option value="2">2 stars & up</option>
          </select>
        </div>

        <button onClick={() => setParams({})} className="btn-outline w-full">
          Reset filters
        </button>
      </aside>

      <section>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold">
              {query.keyword
                ? `Results for "${query.keyword}"`
                : 'All Products'}
            </h2>
          </div>
          <div className="flex items-center gap-2">
            <label className="text-sm text-gray-500">Sort:</label>
            <select
              className="input max-w-[180px]"
              value={query.sort || 'newest'}
              onChange={(e) => setParam('sort', e.target.value)}
            >
              <option value="newest">Newest</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
              <option value="rating_desc">Top Rated</option>
            </select>
          </div>
        </div>

        {loading ? (
          <Loader />
        ) : error ? (
          <Message variant="error">{error}</Message>
        ) : products.length === 0 ? (
          <Message>No products match these filters.</Message>
        ) : (
          <>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4">
              {products.map((p) => (
                <ProductCard key={p._id} product={p} />
              ))}
            </div>

            {pages > 1 && (
              <div className="mt-8 flex items-center justify-center gap-2">
                {Array.from({ length: pages }).map((_, idx) => {
                  const n = idx + 1;
                  const active = n === page;
                  return (
                    <button
                      key={n}
                      onClick={() => setParam('pageNumber', n)}
                      className={`h-9 w-9 rounded-lg text-sm font-medium ${
                        active
                          ? 'bg-brand-600 text-white'
                          : 'bg-white text-gray-700 ring-1 ring-gray-200 hover:bg-gray-50'
                      }`}
                    >
                      {n}
                    </button>
                  );
                })}
              </div>
            )}
          </>
        )}
      </section>
    </div>
  );
}
