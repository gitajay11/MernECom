import { Link } from 'react-router-dom';

export default function CheckoutSteps({ step }) {
  const steps = [
    { num: 1, label: 'Sign In', path: '/login' },
    { num: 2, label: 'Shipping', path: '/shipping' },
    { num: 3, label: 'Payment', path: '/payment' },
    { num: 4, label: 'Place Order', path: '/placeorder' },
  ];
  return (
    <div className="my-6 flex flex-wrap items-center justify-center gap-3 text-sm">
      {steps.map((s, i) => {
        const active = step >= s.num;
        return (
          <div key={s.num} className="flex items-center gap-3">
            {active ? (
              <Link
                to={s.path}
                className="flex items-center gap-2 rounded-full bg-brand-50 px-3 py-1 font-medium text-brand-700"
              >
                <span className="grid h-6 w-6 place-items-center rounded-full bg-brand-600 text-xs text-white">
                  {s.num}
                </span>
                {s.label}
              </Link>
            ) : (
              <span className="flex items-center gap-2 rounded-full bg-gray-100 px-3 py-1 text-gray-400">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-gray-300 text-xs text-white">
                  {s.num}
                </span>
                {s.label}
              </span>
            )}
            {i < steps.length - 1 && (
              <span className="h-px w-6 bg-gray-300" />
            )}
          </div>
        );
      })}
    </div>
  );
}
