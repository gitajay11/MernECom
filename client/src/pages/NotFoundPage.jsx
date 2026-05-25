import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div className="grid place-items-center py-20 text-center">
      <div>
        <h1 className="text-7xl font-extrabold text-brand-600">404</h1>
        <p className="mt-3 text-lg text-gray-600">Page not found</p>
        <Link to="/" className="btn-primary mt-6 inline-block">
          Back to Home
        </Link>
      </div>
    </div>
  );
}
