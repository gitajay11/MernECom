import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import toast from 'react-hot-toast';
import api from '../utils/api';
import { setCredentials } from '../store/slices/authSlice';
import Loader from '../components/Loader';
import Message from '../components/Message';
import { currency, formatDate } from '../utils/format';

export default function ProfilePage() {
  const { userInfo } = useSelector((s) => s.auth);
  const dispatch = useDispatch();
  const [params, setParams] = useSearchParams();
  const initialTab = params.get('tab') === 'orders' ? 'orders' : 'profile';
  const [tab, setTab] = useState(initialTab);

  const [name, setName] = useState(userInfo?.name || '');
  const [email, setEmail] = useState(userInfo?.email || '');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [saving, setSaving] = useState(false);

  const [orders, setOrders] = useState([]);
  const [loadingOrders, setLoadingOrders] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (tab === 'orders') {
      (async () => {
        try {
          setLoadingOrders(true);
          const { data } = await api.get('/api/orders/myorders');
          setOrders(data);
        } catch (err) {
          setError(err.message);
        } finally {
          setLoadingOrders(false);
        }
      })();
    }
  }, [tab]);

  const setTabAndUrl = (t) => {
    setTab(t);
    const next = new URLSearchParams(params);
    next.set('tab', t);
    setParams(next);
  };

  const updateProfile = async (e) => {
    e.preventDefault();
    if (password && password !== confirm)
      return toast.error('Passwords do not match');
    try {
      setSaving(true);
      const body = { name, email };
      if (password) body.password = password;
      const { data } = await api.put('/api/users/profile', body);
      dispatch(setCredentials({ ...userInfo, ...data }));
      setPassword('');
      setConfirm('');
      toast.success('Profile updated');
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <h1 className="mb-4 text-2xl font-bold">My Account</h1>
      <div className="mb-6 flex gap-2 border-b">
        {[
          { id: 'profile', label: 'Profile' },
          { id: 'orders', label: 'Orders' },
        ].map((t) => (
          <button
            key={t.id}
            onClick={() => setTabAndUrl(t.id)}
            className={`px-4 py-2 text-sm font-semibold ${
              tab === t.id
                ? 'border-b-2 border-brand-600 text-brand-700'
                : 'text-gray-500 hover:text-gray-800'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'profile' && (
        <form onSubmit={updateProfile} className="card max-w-xl space-y-4 p-6">
          <div>
            <label className="label">Name</label>
            <input
              className="input"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div>
            <label className="label">Email</label>
            <input
              type="email"
              className="input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="label">New Password</label>
              <input
                type="password"
                className="input"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            <div>
              <label className="label">Confirm Password</label>
              <input
                type="password"
                className="input"
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
              />
            </div>
          </div>
          <button disabled={saving} className="btn-primary">
            {saving ? 'Saving...' : 'Save changes'}
          </button>
        </form>
      )}

      {tab === 'orders' && (
        <div>
          {loadingOrders ? (
            <Loader />
          ) : error ? (
            <Message variant="error">{error}</Message>
          ) : orders.length === 0 ? (
            <Message>You haven't placed any orders yet.</Message>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full overflow-hidden rounded-2xl bg-white text-sm shadow-sm ring-1 ring-gray-100">
                <thead className="bg-gray-50 text-left text-xs uppercase tracking-wide text-gray-600">
                  <tr>
                    <th className="px-4 py-3">Order</th>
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
                          Details
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
