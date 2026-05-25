import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { useState } from 'react';
import {
  FaShoppingCart,
  FaUser,
  FaSearch,
  FaHeart,
  FaBars,
  FaTimes,
} from 'react-icons/fa';
import { logout } from '../store/slices/authSlice';
import toast from 'react-hot-toast';

export default function Navbar() {
  const { userInfo } = useSelector((s) => s.auth);
  const { cartItems } = useSelector((s) => s.cart);
  const { items: wishlist } = useSelector((s) => s.wishlist);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [keyword, setKeyword] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  const onSearch = (e) => {
    e.preventDefault();
    const q = keyword.trim();
    navigate(q ? `/products?keyword=${encodeURIComponent(q)}` : '/products');
    setKeyword('');
    setMenuOpen(false);
  };

  const handleLogout = () => {
    dispatch(logout());
    toast.success('Logged out');
    setUserMenuOpen(false);
    navigate('/login');
  };

  const cartCount = cartItems.reduce((acc, i) => acc + i.qty, 0);

  return (
    <header className="sticky top-0 z-40 border-b border-gray-100 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2">
          <button
            className="md:hidden"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>
          <Link to="/" className="text-xl font-extrabold tracking-tight">
            <span className="text-brand-600">Shop</span>
            <span>MERN</span>
          </Link>
        </div>

        <form
          onSubmit={onSearch}
          className="hidden flex-1 max-w-xl items-center gap-2 md:flex"
        >
          <div className="relative flex-1">
            <FaSearch className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              placeholder="Search for products, brands, categories..."
              className="input pl-9"
            />
          </div>
          <button className="btn-primary" type="submit">
            Search
          </button>
        </form>

        <nav className="flex items-center gap-2 sm:gap-4">
          <NavLink
            to="/wishlist"
            className="relative grid h-10 w-10 place-items-center rounded-full text-gray-600 hover:bg-gray-100"
            aria-label="Wishlist"
          >
            <FaHeart />
            {wishlist.length > 0 && (
              <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-red-500 px-1 text-[10px] font-bold text-white">
                {wishlist.length}
              </span>
            )}
          </NavLink>
          <NavLink
            to="/cart"
            className="relative grid h-10 w-10 place-items-center rounded-full text-gray-600 hover:bg-gray-100"
            aria-label="Cart"
          >
            <FaShoppingCart />
            {cartCount > 0 && (
              <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-brand-600 px-1 text-[10px] font-bold text-white">
                {cartCount}
              </span>
            )}
          </NavLink>

          {userInfo ? (
            <div className="relative">
              <button
                onClick={() => setUserMenuOpen((v) => !v)}
                className="flex items-center gap-2 rounded-full bg-gray-100 px-3 py-1.5 text-sm font-medium hover:bg-gray-200"
              >
                <FaUser />
                <span className="hidden sm:inline">
                  {userInfo.name.split(' ')[0]}
                </span>
              </button>
              {userMenuOpen && (
                <div className="absolute right-0 mt-2 w-56 overflow-hidden rounded-xl bg-white shadow-lg ring-1 ring-gray-100">
                  <Link
                    to="/profile"
                    onClick={() => setUserMenuOpen(false)}
                    className="block px-4 py-2 text-sm hover:bg-gray-50"
                  >
                    My Profile
                  </Link>
                  <Link
                    to="/profile?tab=orders"
                    onClick={() => setUserMenuOpen(false)}
                    className="block px-4 py-2 text-sm hover:bg-gray-50"
                  >
                    My Orders
                  </Link>
                  {userInfo.isAdmin && (
                    <Link
                      to="/admin"
                      onClick={() => setUserMenuOpen(false)}
                      className="block bg-brand-50 px-4 py-2 text-sm font-medium text-brand-700 hover:bg-brand-100"
                    >
                      Admin Dashboard
                    </Link>
                  )}
                  <button
                    onClick={handleLogout}
                    className="block w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-red-50"
                  >
                    Log out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link to="/login" className="btn-primary text-sm">
              Sign in
            </Link>
          )}
        </nav>
      </div>

      {menuOpen && (
        <div className="border-t border-gray-100 bg-white p-3 md:hidden">
          <form onSubmit={onSearch} className="flex items-center gap-2">
            <input
              type="text"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              placeholder="Search..."
              className="input"
            />
            <button className="btn-primary" type="submit">
              Go
            </button>
          </form>
        </div>
      )}
    </header>
  );
}
