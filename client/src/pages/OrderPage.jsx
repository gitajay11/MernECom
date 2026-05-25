import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import toast from 'react-hot-toast';
import api from '../utils/api';
import Loader from '../components/Loader';
import Message from '../components/Message';
import { currency, formatDate } from '../utils/format';

export default function OrderPage() {
  const { id } = useParams();
  const { userInfo } = useSelector((s) => s.auth);
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [paying, setPaying] = useState(false);
  const [delivering, setDelivering] = useState(false);

  const fetchOrder = async () => {
    try {
      setLoading(true);
      const { data } = await api.get(`/api/orders/${id}`);
      setOrder(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrder();
  }, [id]);

  const payNow = async () => {
    try {
      setPaying(true);
      await api.put(`/api/orders/${id}/pay`);
      toast.success('Payment successful (mock)');
      fetchOrder();
    } catch (err) {
      toast.error(err.message);
    } finally {
      setPaying(false);
    }
  };

  const deliverNow = async () => {
    try {
      setDelivering(true);
      await api.put(`/api/orders/${id}/deliver`);
      toast.success('Marked as delivered');
      fetchOrder();
    } catch (err) {
      toast.error(err.message);
    } finally {
      setDelivering(false);
    }
  };

  if (loading) return <Loader />;
  if (error) return <Message variant="error">{error}</Message>;
  if (!order) return null;

  return (
    <div className="grid gap-6 md:grid-cols-[1fr_360px]">
      <section className="space-y-4">
        <h1 className="text-xl font-bold">Order #{order._id}</h1>

        <div className="card p-5">
          <h2 className="text-lg font-bold">Shipping</h2>
          <p className="text-sm text-gray-600">
            <strong>Name:</strong> {order.user.name}
          </p>
          <p className="text-sm text-gray-600">
            <strong>Email:</strong> {order.user.email}
          </p>
          <p className="text-sm text-gray-600">
            <strong>Address:</strong> {order.shippingAddress.address},{' '}
            {order.shippingAddress.city} {order.shippingAddress.postalCode},{' '}
            {order.shippingAddress.country}
          </p>
          {order.isDelivered ? (
            <div className="mt-3">
              <Message variant="success">
                Delivered on {formatDate(order.deliveredAt)}
              </Message>
            </div>
          ) : (
            <div className="mt-3">
              <Message variant="warning">Not delivered</Message>
            </div>
          )}
        </div>

        <div className="card p-5">
          <h2 className="text-lg font-bold">Payment</h2>
          <p className="text-sm text-gray-600">
            <strong>Method:</strong> {order.paymentMethod}
          </p>
          {order.isPaid ? (
            <div className="mt-3">
              <Message variant="success">
                Paid on {formatDate(order.paidAt)}
              </Message>
            </div>
          ) : (
            <div className="mt-3">
              <Message variant="warning">Not paid</Message>
            </div>
          )}
        </div>

        <div className="card p-5">
          <h2 className="text-lg font-bold">Items</h2>
          <ul className="mt-3 divide-y">
            {order.orderItems.map((item) => (
              <li key={item._id} className="flex items-center gap-3 py-3">
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-14 w-14 rounded-lg object-cover"
                />
                <Link
                  to={`/product/${item.product}`}
                  className="flex-1 text-sm font-medium hover:text-brand-600"
                >
                  {item.name}
                </Link>
                <div className="text-sm text-gray-600">
                  {item.qty} x {currency(item.price)} ={' '}
                  <strong>{currency(item.qty * item.price)}</strong>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <aside className="card sticky top-20 h-fit p-5">
        <h2 className="mb-4 text-lg font-bold">Order Summary</h2>
        <dl className="space-y-2 text-sm">
          <div className="flex justify-between">
            <dt>Items</dt>
            <dd>{currency(order.itemsPrice)}</dd>
          </div>
          <div className="flex justify-between">
            <dt>Shipping</dt>
            <dd>{currency(order.shippingPrice)}</dd>
          </div>
          <div className="flex justify-between">
            <dt>Tax</dt>
            <dd>{currency(order.taxPrice)}</dd>
          </div>
          <hr className="my-2" />
          <div className="flex justify-between text-base font-bold">
            <dt>Total</dt>
            <dd>{currency(order.totalPrice)}</dd>
          </div>
        </dl>
        {!order.isPaid && (
          <button
            onClick={payNow}
            disabled={paying}
            className="btn-primary mt-4 w-full"
          >
            {paying ? 'Processing...' : 'Pay Now (Mock)'}
          </button>
        )}
        {userInfo?.isAdmin && order.isPaid && !order.isDelivered && (
          <button
            onClick={deliverNow}
            disabled={delivering}
            className="btn-outline mt-3 w-full"
          >
            {delivering ? 'Updating...' : 'Mark as Delivered'}
          </button>
        )}
      </aside>
    </div>
  );
}
