import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FaBoxes, FaShoppingBag, FaUsers, FaDollarSign } from 'react-icons/fa';
import api from '../../utils/api';
import Loader from '../../components/Loader';
import Message from '../../components/Message';
import { currency, formatDate } from '../../utils/format';

export default function AdminDashboard() {
  const [data, setData] = useState({ orders: [], products: [], users: [] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    (async () => {
      try {
        const [orders, products, users] = await Promise.all([
          api.get('/api/orders'),
          api.get('/api/products?pageSize=1000'),
          api.get('/api/users'),
        ]);
        setData({
          orders: orders.data,
          products: products.data.products,
          users: users.data,
        });
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (loading) return <Loader />;
  if (error) return <Message variant="error">{error}</Message>;

  const revenue = data.orders
    .filter((o) => o.isPaid)
    .reduce((acc, o) => acc + o.totalPrice, 0);

  const tiles = [
    {
      label: 'Revenue',
      value: currency(revenue),
      icon: <FaDollarSign />,
      color: 'bg-green-100 text-green-700',
    },
    {
      label: 'Orders',
      value: data.orders.length,
      icon: <FaShoppingBag />,
      color: 'bg-brand-100 text-brand-700',
    },
    {
      label: 'Products',
      value: data.products.length,
      icon: <FaBoxes />,
      color: 'bg-amber-100 text-amber-700',
    },
    {
      label: 'Users',
      value: data.users.length,
      icon: <FaUsers />,
      color: 'bg-purple-100 text-purple-700',
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Admin Dashboard</h1>
        <div className="flex gap-2">
          <Link to="/admin/products" className="btn-outline">
            Products
          </Link>
          <Link to="/admin/orders" className="btn-outline">
            Orders
          </Link>
          <Link to="/admin/users" className="btn-outline">
            Users
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {tiles.map((t) => (
          <div key={t.label} className="card p-5">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs uppercase text-gray-500">{t.label}</div>
                <div className="mt-1 text-2xl font-bold">{t.value}</div>
              </div>
              <div
                className={`grid h-10 w-10 place-items-center rounded-full ${t.color}`}
              >
                {t.icon}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="card p-5">
        <h2 className="mb-3 text-lg font-bold">Recent Orders</h2>
        {data.orders.length === 0 ? (
          <Message>No orders yet</Message>
        ) : (
          <table className="w-full text-sm">
            <thead className="text-left text-xs uppercase text-gray-500">
              <tr>
                <th className="py-2">Order</th>
                <th className="py-2">User</th>
                <th className="py-2">Date</th>
                <th className="py-2">Total</th>
                <th className="py-2">Paid</th>
                <th></th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {data.orders.slice(0, 5).map((o) => (
                <tr key={o._id}>
                  <td className="py-2 font-mono text-xs">{o._id.slice(-8)}</td>
                  <td className="py-2">{o.user?.name}</td>
                  <td className="py-2">{formatDate(o.createdAt)}</td>
                  <td className="py-2">{currency(o.totalPrice)}</td>
                  <td className="py-2">
                    {o.isPaid ? (
                      <span className="font-semibold text-green-600">Yes</span>
                    ) : (
                      <span className="text-red-600">No</span>
                    )}
                  </td>
                  <td className="py-2 text-right">
                    <Link
                      to={`/order/${o._id}`}
                      className="font-semibold text-brand-600 hover:underline"
                    >
                      View
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
