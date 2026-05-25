import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { savePaymentMethod } from '../store/slices/cartSlice';
import CheckoutSteps from '../components/CheckoutSteps';

export default function PaymentPage() {
  const { shippingAddress } = useSelector((s) => s.cart);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    if (!shippingAddress?.address) navigate('/shipping');
  }, [shippingAddress, navigate]);

  const [paymentMethod, setPaymentMethod] = useState('MockPay');

  const submit = (e) => {
    e.preventDefault();
    dispatch(savePaymentMethod(paymentMethod));
    navigate('/placeorder');
  };

  return (
    <div className="mx-auto max-w-xl py-4">
      <CheckoutSteps step={3} />
      <h1 className="mb-4 text-2xl font-bold">Payment Method</h1>
      <form onSubmit={submit} className="card space-y-3 p-6">
        {[
          { id: 'MockPay', label: 'MockPay (instant, no real charge)' },
          { id: 'COD', label: 'Cash on Delivery' },
          { id: 'BankTransfer', label: 'Bank Transfer (manual)' },
        ].map((m) => (
          <label
            key={m.id}
            className={`flex cursor-pointer items-center gap-3 rounded-lg border p-3 ${
              paymentMethod === m.id
                ? 'border-brand-500 bg-brand-50'
                : 'border-gray-200'
            }`}
          >
            <input
              type="radio"
              name="payment"
              value={m.id}
              checked={paymentMethod === m.id}
              onChange={(e) => setPaymentMethod(e.target.value)}
            />
            <span className="text-sm font-medium">{m.label}</span>
          </label>
        ))}
        <button type="submit" className="btn-primary mt-2 w-full">
          Continue
        </button>
      </form>
    </div>
  );
}
