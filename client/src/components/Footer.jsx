export default function Footer() {
  return (
    <footer className="mt-12 border-t border-gray-100 bg-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-4 lg:px-8">
        <div>
          <h4 className="text-lg font-extrabold">
            <span className="text-brand-600">Shop</span>MERN
          </h4>
          <p className="mt-2 text-sm text-gray-500">
            Modern e-commerce built with MongoDB, Express, React, and Node.
          </p>
        </div>
        <div>
          <h5 className="mb-3 text-sm font-semibold uppercase text-gray-700">
            Shop
          </h5>
          <ul className="space-y-2 text-sm text-gray-600">
            <li>Electronics</li>
            <li>Clothing</li>
            <li>Footwear</li>
            <li>Home</li>
          </ul>
        </div>
        <div>
          <h5 className="mb-3 text-sm font-semibold uppercase text-gray-700">
            Help
          </h5>
          <ul className="space-y-2 text-sm text-gray-600">
            <li>Shipping</li>
            <li>Returns</li>
            <li>FAQ</li>
            <li>Contact</li>
          </ul>
        </div>
        <div>
          <h5 className="mb-3 text-sm font-semibold uppercase text-gray-700">
            Subscribe
          </h5>
          <p className="mb-3 text-sm text-gray-600">
            Get the latest news and deals.
          </p>
          <div className="flex gap-2">
            <input
              type="email"
              placeholder="you@example.com"
              className="input"
            />
            <button className="btn-primary">Join</button>
          </div>
        </div>
      </div>
      <div className="border-t border-gray-100 py-4 text-center text-xs text-gray-500">
        &copy; {new Date().getFullYear()} ShopMERN. All rights reserved.
      </div>
    </footer>
  );
}
