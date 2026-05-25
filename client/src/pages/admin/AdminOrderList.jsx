import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../utils/api';
import Loader from '../../components/Loader';
import Message from '../../components/Message';
import { currency, formatDate } from '../../utils/format';

export default function AdminOrderList() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    (async () => {
      try {
        const { data } = await api.get('/api/orders');
        setOrders(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (loading) return <Loader />;
  if (error) return <Message variant="error">{error}</Message>;

  return (
    <div>
      <h1 className="mb-4 text-2xl font-bold">Orders</h1>
      {orders.length === 0 ? (
        <Message>No orders yet</Message>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full overflow-hidden rounded-2xl bg-white text-sm shadow-sm ring-1 ring-gray-100">
            <thead className="bg-gray-50 text-left text-xs uppercase text-gray-600">
              <tr>
                <th className="px-4 py-3">ID</th>
                <th className="px-4 py-3">User</th>
                <th className="px-4 py-3">Date</th>
                <th className="px-4 py-3">Total</th>
                <th className="px-4 py-3">Paid</th>
                <th className="px-4 py-3">Delivered</th>
                <th className="px-4 py-3"></th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {orders.map((o) => (
                <tr key={o._id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 font-mono text-xs">
                    {o._id.slice(-8)}
                  </td>
                  <td className="px-4 py-3">{o.user?.name}</td>
                  <td className="px-4 py-3">{formatDate(o.createdAt)}</td>
                  <td className="px-4 py-3">{currency(o.totalPrice)}</td>
                  <td className="px-4 py-3">
                    {o.isPaid ? (
                      <span className="font-semibold text-green-600">
                        {formatDate(o.paidAt)}
                      </span>
                    ) : (
                      <span className="text-red-600">No</span>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    {o.isDelivered ? (
                      <span className="font-semibold text-green-600">
                        {formatDate(o.deliveredAt)}
                      </span>
                    ) : (
                      <span className="text-red-600">No</span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-right">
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
        </div>
      )}
    </div>
  );
}
