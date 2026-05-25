import { useEffect, useState } from 'react';
import { FaTrash, FaCheck, FaTimes } from 'react-icons/fa';
import toast from 'react-hot-toast';
import api from '../../utils/api';
import Loader from '../../components/Loader';
import Message from '../../components/Message';

export default function AdminUserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const { data } = await api.get('/api/users');
      setUsers(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const remove = async (id) => {
    if (!confirm('Delete this user?')) return;
    try {
      await api.delete(`/api/users/${id}`);
      toast.success('Deleted');
      fetchUsers();
    } catch (err) {
      toast.error(err.message);
    }
  };

  if (loading) return <Loader />;
  if (error) return <Message variant="error">{error}</Message>;

  return (
    <div>
      <h1 className="mb-4 text-2xl font-bold">Users</h1>
      <div className="overflow-x-auto">
        <table className="w-full overflow-hidden rounded-2xl bg-white text-sm shadow-sm ring-1 ring-gray-100">
          <thead className="bg-gray-50 text-left text-xs uppercase text-gray-600">
            <tr>
              <th className="px-4 py-3">ID</th>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Email</th>
              <th className="px-4 py-3">Admin</th>
              <th className="px-4 py-3"></th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {users.map((u) => (
              <tr key={u._id} className="hover:bg-gray-50">
                <td className="px-4 py-3 font-mono text-xs">
                  {u._id.slice(-6)}
                </td>
                <td className="px-4 py-3">{u.name}</td>
                <td className="px-4 py-3">
                  <a
                    className="text-brand-600 hover:underline"
                    href={`mailto:${u.email}`}
                  >
                    {u.email}
                  </a>
                </td>
                <td className="px-4 py-3">
                  {u.isAdmin ? (
                    <FaCheck className="text-green-600" />
                  ) : (
                    <FaTimes className="text-red-600" />
                  )}
                </td>
                <td className="px-4 py-3 text-right">
                  <button
                    onClick={() => remove(u._id)}
                    className="grid h-8 w-8 place-items-center rounded-lg text-red-600 hover:bg-red-50"
                  >
                    <FaTrash />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
