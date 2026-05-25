import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import toast from 'react-hot-toast';
import api from '../utils/api';
import { clearCart } from '../store/slices/cartSlice';
import CheckoutSteps from '../components/CheckoutSteps';
import Message from '../components/Message';
import { currency } from '../utils/format';

export default function PlaceOrderPage() {
  const { cartItems, shippingAddress, paymentMethod } = useSelector(
    (s) => s.cart
  );
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [placing, setPlacing] = useState(false);

  const itemsPrice = Number(
    cartItems.reduce((acc, i) => acc + i.price * i.qty, 0).toFixed(2)
  );
  const shippingPrice = itemsPrice > 100 ? 0 : 10;
  const taxPrice = Number((0.1 * itemsPrice).toFixed(2));
  const totalPrice = Number((itemsPrice + shippingPrice + taxPrice).toFixed(2));

  const placeOrder = async () => {
    try {
      setPlacing(true);
      const { data } = await api.post('/api/orders', {
        orderItems: cartItems,
        shippingAddress,
        paymentMethod,
        itemsPrice,
        taxPrice,
        shippingPrice,
        totalPrice,
      });
      dispatch(clearCart());
      toast.success('Order placed');
      navigate(`/order/${data._id}`);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setPlacing(false);
    }
  };

  return (
    <div className="py-2">
      <CheckoutSteps step={4} />
      <div className="grid gap-6 md:grid-cols-[1fr_360px]">
        <section className="space-y-4">
          <div className="card p-5">
            <h2 className="text-lg font-bold">Shipping</h2>
            <p className="mt-1 text-sm text-gray-600">
              {shippingAddress.address}, {shippingAddress.city}{' '}
              {shippingAddress.postalCode}, {shippingAddress.country}
            </p>
          </div>
          <div className="card p-5">
            <h2 className="text-lg font-bold">Payment Method</h2>
            <p className="mt-1 text-sm text-gray-600">{paymentMethod}</p>
          </div>
          <div className="card p-5">
            <h2 className="text-lg font-bold">Order Items</h2>
            {cartItems.length === 0 ? (
              <Message>Your cart is empty</Message>
            ) : (
              <ul className="mt-3 divide-y">
                {cartItems.map((item) => (
                  <li
                    key={item.product}
                    className="flex items-center gap-3 py-3"
                  >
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
            )}
          </div>
        </section>

        <aside className="card sticky top-20 h-fit p-5">
          <h2 className="mb-4 text-lg font-bold">Order Summary</h2>
          <dl className="space-y-2 text-sm">
            <div className="flex justify-between">
              <dt>Items</dt>
              <dd>{currency(itemsPrice)}</dd>
            </div>
            <div className="flex justify-between">
              <dt>Shipping</dt>
              <dd>{currency(shippingPrice)}</dd>
            </div>
            <div className="flex justify-between">
              <dt>Tax</dt>
              <dd>{currency(taxPrice)}</dd>
            </div>
            <hr className="my-2" />
            <div className="flex justify-between text-base font-bold">
              <dt>Total</dt>
              <dd>{currency(totalPrice)}</dd>
            </div>
          </dl>
          <button
            disabled={cartItems.length === 0 || placing}
            onClick={placeOrder}
            className="btn-primary mt-4 w-full"
          >
            {placing ? 'Placing order...' : 'Place Order'}
          </button>
        </aside>
      </div>
    </div>
  );
}
