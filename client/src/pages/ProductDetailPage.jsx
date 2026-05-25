import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import toast from 'react-hot-toast';
import { FaHeart, FaRegHeart } from 'react-icons/fa';
import api from '../utils/api';
import Loader from '../components/Loader';
import Message from '../components/Message';
import Rating from '../components/Rating';
import { addToCart } from '../store/slices/cartSlice';
import { toggleItem } from '../store/slices/wishlistSlice';
import { currency, formatDate } from '../utils/format';

export default function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { userInfo } = useSelector((s) => s.auth);
  const { items: wishlist } = useSelector((s) => s.wishlist);

  const [product, setProduct] = useState(null);
  const [qty, setQty] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const fetchProduct = async () => {
    try {
      setLoading(true);
      const { data } = await api.get(`/api/products/${id}`);
      setProduct(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProduct();
    setQty(1);
  }, [id]);

  if (loading) return <Loader />;
  if (error) return <Message variant="error">{error}</Message>;
  if (!product) return null;

  const inWishlist = wishlist.some((p) => p._id === product._id);

  const handleAddToCart = () => {
    dispatch(
      addToCart({
        product: product._id,
        name: product.name,
        image: product.image,
        price: product.price,
        countInStock: product.countInStock,
        qty,
      })
    );
    toast.success('Added to cart');
    navigate('/cart');
  };

  const handleReview = async (e) => {
    e.preventDefault();
    if (!userInfo) return navigate('/login');
    try {
      setSubmitting(true);
      await api.post(`/api/products/${id}/reviews`, { rating, comment });
      toast.success('Review submitted');
      setComment('');
      setRating(5);
      fetchProduct();
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-10">
      <div className="grid gap-8 md:grid-cols-2">
        <div className="card overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            className="aspect-square w-full object-cover"
          />
        </div>
        <div className="space-y-4">
          <div className="text-xs uppercase tracking-wide text-gray-500">
            {product.brand} &middot; {product.category}
          </div>
          <h1 className="text-3xl font-extrabold">{product.name}</h1>
          <Rating
            value={product.rating}
            text={`${product.numReviews} reviews`}
          />
          <div className="text-3xl font-bold text-brand-700">
            {currency(product.price)}
          </div>
          <p className="text-gray-600">{product.description}</p>
          <div className="text-sm">
            Status:{' '}
            {product.countInStock > 0 ? (
              <span className="font-semibold text-green-600">In Stock</span>
            ) : (
              <span className="font-semibold text-red-600">Out of Stock</span>
            )}
          </div>

          {product.countInStock > 0 && (
            <div className="flex items-center gap-3">
              <label className="text-sm font-medium">Quantity:</label>
              <select
                className="input max-w-[80px]"
                value={qty}
                onChange={(e) => setQty(Number(e.target.value))}
              >
                {[...Array(product.countInStock).keys()].map((x) => (
                  <option key={x + 1} value={x + 1}>
                    {x + 1}
                  </option>
                ))}
              </select>
            </div>
          )}

          <div className="flex flex-wrap gap-3 pt-2">
            <button
              disabled={product.countInStock === 0}
              onClick={handleAddToCart}
              className="btn-primary"
            >
              Add to Cart
            </button>
            <button
              onClick={() => {
                dispatch(toggleItem(product));
                toast.success(
                  inWishlist ? 'Removed from wishlist' : 'Added to wishlist'
                );
              }}
              className="btn-outline"
            >
              {inWishlist ? (
                <>
                  <FaHeart className="mr-2 text-red-500" /> Wishlisted
                </>
              ) : (
                <>
                  <FaRegHeart className="mr-2" /> Add to Wishlist
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      <section className="grid gap-6 md:grid-cols-2">
        <div>
          <h2 className="mb-4 text-xl font-bold">Customer Reviews</h2>
          {product.reviews.length === 0 ? (
            <Message>No reviews yet. Be the first!</Message>
          ) : (
            <ul className="space-y-3">
              {product.reviews.map((r) => (
                <li key={r._id} className="card p-4">
                  <div className="flex items-center justify-between">
                    <strong className="text-sm">{r.name}</strong>
                    <span className="text-xs text-gray-400">
                      {formatDate(r.createdAt)}
                    </span>
                  </div>
                  <Rating value={r.rating} />
                  <p className="mt-2 text-sm text-gray-700">{r.comment}</p>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div>
          <h2 className="mb-4 text-xl font-bold">Write a Review</h2>
          {userInfo ? (
            <form onSubmit={handleReview} className="card space-y-3 p-5">
              <div>
                <label className="label">Rating</label>
                <select
                  className="input"
                  value={rating}
                  onChange={(e) => setRating(Number(e.target.value))}
                >
                  <option value={5}>5 - Excellent</option>
                  <option value={4}>4 - Very Good</option>
                  <option value={3}>3 - Good</option>
                  <option value={2}>2 - Fair</option>
                  <option value={1}>1 - Poor</option>
                </select>
              </div>
              <div>
                <label className="label">Comment</label>
                <textarea
                  rows="4"
                  className="input"
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  required
                />
              </div>
              <button
                type="submit"
                disabled={submitting}
                className="btn-primary"
              >
                {submitting ? 'Submitting...' : 'Submit Review'}
              </button>
            </form>
          ) : (
            <Message>
              Please <a className="font-semibold underline" href="/login">sign in</a>{' '}
              to write a review.
            </Message>
          )}
        </div>
      </section>
    </div>
  );
}
