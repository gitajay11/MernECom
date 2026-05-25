import { useSelector } from 'react-redux';
import ProductCard from '../components/ProductCard';
import Message from '../components/Message';

export default function WishlistPage() {
  const { items } = useSelector((s) => s.wishlist);

  return (
    <div>
      <h1 className="mb-4 text-2xl font-bold">My Wishlist</h1>
      {items.length === 0 ? (
        <Message>Your wishlist is empty.</Message>
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {items.map((p) => (
            <ProductCard key={p._id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}
