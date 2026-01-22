import { Link } from "react-router-dom";
import { formatCurrency } from "../../services/dataService";
import { Star, ShoppingCart, Trash2, Heart, ArrowRight, ExternalLink } from "lucide-react";
import BookCard from "../../components/common/BookCard";
import { useCart } from "../../context/CartContext";
import { useWishlist } from "../../context/WishlistContext";

const WishlistPage = () => {
  const { addToCart } = useCart();
  const { wishlist } = useWishlist();

  // Use real data
  const wishlistItems = wishlist;

  return (
    <div className="bg-[#FCFCFD] min-h-screen font-sans pb-20">
      <div className="container mx-auto max-w-[1200px] px-6 py-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-6">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-12 h-12 bg-red-50 rounded-2xl flex items-center justify-center text-red-500">
                <Heart size={28} className="fill-red-500" />
              </div>
              <h1 className="text-3xl font-extrabold text-dark tracking-tight">Koleksi Keinginan</h1>
            </div>
            <p className="text-gray text-lg">Buku-buku yang Anda tandai untuk dibaca nanti.</p>
          </div>
          <Link
            to="/bookstore"
            className="group flex items-center gap-2 font-bold text-dark hover:text-primary transition-colors bg-white px-6 py-3 rounded-xl border border-gray-200 shadow-sm hover:shadow-md">
            Jelajahi Buku Lainnya{" "}
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {wishlistItems.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
            {wishlistItems.map((book) => (
              <div key={book.id}>
                <BookCard book={book} />
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-32">
            <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6 text-gray-300 animate-bounce">
              <Heart size={40} />
            </div>
            <h3 className="text-2xl font-bold text-dark mb-3">Wah, wishlistmu masih kosong!</h3>
            <p className="text-gray mb-8 max-w-md mx-auto leading-relaxed">
              Jangan biarkan rak bukumu sepi. Temukan cerita-cerita menarik untuk menemani hari-harimu.
            </p>
            <Link
              to="/bookstore"
              className="inline-flex items-center gap-2 bg-primary text-white px-8 py-4 rounded-2xl font-bold shadow-xl shadow-primary/30 hover:scale-105 hover:shadow-primary/40 transition-all duration-300">
              Mulai Belanja <ArrowRight size={20} />
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default WishlistPage;
