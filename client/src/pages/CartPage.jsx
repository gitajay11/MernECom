import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { FaTrash } from 'react-icons/fa';
import { addToCart, removeFromCart } from '../store/slices/cartSlice';
import Message from '../components/Message';
import { currency } from '../utils/format';

export default function CartPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { cartItems } = useSelector((s) => s.cart);
  const { userInfo } = useSelector((s) => s.auth);

  const subtotal = cartItems.reduce((acc, i) => acc + i.qty * i.price, 0);
  const itemCount = cartItems.reduce((acc, i) => acc + i.qty, 0);

  const handleCheckout = () => {
    if (!userInfo) navigate('/login?redirect=/shipping');
    else navigate('/shipping');
  };

  return (
    <div className="grid gap-6 md:grid-cols-[1fr_360px]">
      <section>
        <h1 className="mb-4 text-2xl font-bold">Shopping Cart</h1>
        {cartItems.length === 0 ? (
          <Message>
            Your cart is empty. <Link className="font-semibold underline" to="/products">Continue shopping</Link>
          </Message>
        ) : (
          <ul className="space-y-3">
            {cartItems.map((item) => (
              <li
                key={item.product}
                className="card flex items-center gap-4 p-4"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-20 w-20 rounded-lg object-cover"
                />
                <div className="flex-1">
                  <Link
                    to={`/product/${item.product}`}
                    className="font-semibold hover:text-brand-600"
                  >
                    {item.name}
                  </Link>
                  <div className="mt-1 text-sm text-gray-500">
                    {currency(item.price)}
                  </div>
                </div>
                <select
                  className="input max-w-[80px]"
                  value={item.qty}
                  onChange={(e) =>
                    dispatch(
                      addToCart({ ...item, qty: Number(e.target.value) })
                    )
                  }
                >
                  {[...Array(item.countInStock || 10).keys()].map((x) => (
                    <option key={x + 1} value={x + 1}>
                      {x + 1}
                    </option>
                  ))}
                </select>
                <button
                  onClick={() => dispatch(removeFromCart(item.product))}
                  className="grid h-10 w-10 place-items-center rounded-lg text-red-600 hover:bg-red-50"
                  aria-label="Remove"
                >
                  <FaTrash />
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>

      <aside className="card sticky top-20 h-fit p-5">
        <h2 className="mb-4 text-lg font-bold">Order Summary</h2>
        <dl className="space-y-2 text-sm">
          <div className="flex justify-between">
            <dt>Items ({itemCount})</dt>
            <dd>{currency(subtotal)}</dd>
          </div>
          <div className="flex justify-between text-gray-500">
            <dt>Shipping</dt>
            <dd>Calculated at checkout</dd>
          </div>
        </dl>
        <hr className="my-3" />
        <div className="flex justify-between text-base font-bold">
          <span>Subtotal</span>
          <span>{currency(subtotal)}</span>
        </div>
        <button
          disabled={cartItems.length === 0}
          onClick={handleCheckout}
          className="btn-primary mt-4 w-full"
        >
          Proceed to Checkout
        </button>
      </aside>
    </div>
  );
}
