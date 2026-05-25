import { Link } from 'react-router-dom';
import { FaHeart, FaRegHeart } from 'react-icons/fa';
import { useDispatch, useSelector } from 'react-redux';
import toast from 'react-hot-toast';
import Rating from './Rating';
import { currency } from '../utils/format';
import { toggleItem } from '../store/slices/wishlistSlice';

export default function ProductCard({ product }) {
  const dispatch = useDispatch();
  const { items } = useSelector((s) => s.wishlist);
  const inWishlist = items.some((p) => p._id === product._id);

  const handleWishlist = (e) => {
    e.preventDefault();
    dispatch(toggleItem(product));
    toast.success(inWishlist ? 'Removed from wishlist' : 'Added to wishlist');
  };

  return (
    <Link
      to={`/product/${product._id}`}
      className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-gray-100 transition hover:-translate-y-0.5 hover:shadow-md"
    >
      <div className="relative aspect-square overflow-hidden bg-gray-50">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <button
          onClick={handleWishlist}
          className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-white/90 text-gray-700 shadow ring-1 ring-gray-100 transition hover:scale-105"
          aria-label="Toggle wishlist"
        >
          {inWishlist ? (
            <FaHeart className="text-red-500" />
          ) : (
            <FaRegHeart />
          )}
        </button>
        {product.countInStock === 0 && (
          <div className="absolute left-3 top-3 rounded-full bg-red-600 px-2 py-0.5 text-xs font-semibold text-white">
            Out of stock
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <div className="text-xs uppercase tracking-wide text-gray-500">
          {product.brand}
        </div>
        <h3 className="line-clamp-2 text-sm font-semibold text-gray-900">
          {product.name}
        </h3>
        <Rating
          value={product.rating}
          text={`(${product.numReviews})`}
        />
        <div className="mt-auto flex items-center justify-between pt-2">
          <span className="text-lg font-bold text-gray-900">
            {currency(product.price)}
          </span>
          <span className="text-xs font-medium text-brand-600 group-hover:underline">
            View
          </span>
        </div>
      </div>
    </Link>
  );
}
