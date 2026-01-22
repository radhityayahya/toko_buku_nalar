import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { getProductById, getBooks, formatCurrency } from "../../services/dataService";
import { useToast } from "../../context/ToastContext";
import {
  Star,
  Heart,
  Twitter,
  Facebook,
  Share2,
  ShoppingCart,
  Minus,
  Plus,
  ArrowRight,
} from "lucide-react";
import { useCart } from "../../context/CartContext";
import { useWishlist } from "../../context/WishlistContext";
import ConfirmationModal from "../../components/ui/ConfirmationModal";
const BookDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, checkItemExists } = useCart();
  const { wishlist, toggleWishlist } = useWishlist();
  const numericId = parseInt(id);
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [relatedBooks, setRelatedBooks] = useState([]);
  const [recommendedBooks, setRecommendedBooks] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const bookData = await getProductById(numericId);

        if (bookData) {
          // Defensive sanitization
          if (typeof bookData.tags === 'string') {
            try {
              bookData.tags = JSON.parse(bookData.tags);
            } catch (e) {
              bookData.tags = [];
            }
          }
          bookData.tags = Array.isArray(bookData.tags) ? bookData.tags : [];
          bookData.rating = Number(bookData.rating) || 4.5;
          bookData.reviews_count = Number(bookData.reviews_count) || 0;
          bookData.price = Number(bookData.price) || 0;
          bookData.originalPrice = bookData.originalPrice ? Number(bookData.originalPrice) : null;
          bookData.discount = Number(bookData.discount) || 0;

          setBook(bookData);

          const allBooks = await getBooks();
          const safeAllBooks = Array.isArray(allBooks) ? allBooks : [];

          const related = safeAllBooks
            .filter((b) => b.id !== bookData.id && b.category === bookData.category)
            .slice(0, 4);
          setRelatedBooks(related);

          // Use the rest as recommendations
          setRecommendedBooks(safeAllBooks.slice(0, 6));
        } else {
          setBook(null);
        }
      } catch (error) {
        console.error("Error loading book", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [numericId]);

  // const foundBook = books.find((b) => b.id === numericId); // Removed
  // const book = foundBook || books[0]; // Removed
  const [activeTab, setActiveTab] = useState("details"); // 'details' or 'reviews'
  const [quantity, setQuantity] = useState(1);
  const toast = useToast();
  const [showDuplicateModal, setShowDuplicateModal] = useState(false);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!book) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-dark mb-2">Buku Tidak Ditemukan</h2>
          <Link to="/bookstore" className="text-primary hover:underline">
            Kembali ke Toko Buku
          </Link>
        </div>
      </div>
    );
  }
  const handleAddToCart = () => {
    if (checkItemExists(book.id)) {
      setShowDuplicateModal(true);
      return;
    }
    confirmAddToCart();
  };
  const confirmAddToCart = () => {
    addToCart({ ...book, quantity });
    toast.success(`${book.title} berhasil ditambahkan ke keranjang!`);
    setShowDuplicateModal(false);
  };
  const handleBuyNow = () => {
    navigate("/checkout", { state: { items: [{ ...book, quantity }] } });
  };

  const handleToggleWishlist = () => {
    toggleWishlist(book);
    const isInWishlist = wishlist.some((item) => item.id === book.id);
    if (!isInWishlist) {
      toast.success(`${book.title} ditambahkan ke wishlist!`);
    } else {
      toast.success(`${book.title} dihapus dari wishlist!`);
    }
  };

  const isInWishlist = wishlist.some((item) => item.id === book.id);
  // relatedBooks is now in state
  const reviews = [
    {
      name: "David Ola",
      avatar: "https://i.pravatar.cc/150?img=12",
      rating: 5,
      date: "2 weeks ago",
      text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    },
    {
      name: "Moni Lee",
      avatar: "https://i.pravatar.cc/150?img=45",
      rating: 3.5,
      date: "3 weeks ago",
      text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
    },
    {
      name: "Miranda Hali",
      avatar: "https://i.pravatar.cc/150?img=33",
      rating: 5,
      date: "1 month ago",
      text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    },
    {
      name: "Rebecca von Straßenburg",
      avatar: "https://i.pravatar.cc/150?img=28",
      rating: 2,
      date: "1 month ago",
      text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    },
  ];
  const ratingBreakdown = [
    { stars: 5, percentage: 80, count: "8k" },
    { stars: 4, percentage: 45, count: "4.5k" },
    { stars: 3, percentage: 25, count: "2.5k" },
    { stars: 2, percentage: 12, count: "1.2k" },
    { stars: 1, percentage: 8, count: "800" },
  ];
  const avgRating = 4.7;
  return (
    <div className="bg-[#FCFCFD] min-h-screen font-sans">
      <div className="container mx-auto max-w-[1600px] px-4 md:px-6 py-8">
        <ConfirmationModal
          isOpen={showDuplicateModal}
          onClose={() => setShowDuplicateModal(false)}
          onConfirm={confirmAddToCart}
          title="Item Sudah Ada di Keranjang"
          message={`Buku "${book.title}" sudah ada di dalam keranjang belanja Anda. Apakah Anda yakin ingin menambahkannya lagi?`}
          confirmText="Tambah Lagi"
          cancelText="Batal"
        />
        <div className="text-sm text-gray mb-8">
          <Link to="/" className="hover:text-primary">
            Beranda
          </Link>{" "}
          /
          <Link to="/bookstore" className="hover:text-primary">
            {" "}
            Buku
          </Link>{" "}
          /<span className="text-dark font-medium"> {book.title}</span>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          <div className="col-span-1 lg:col-span-8">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-8">
              <div className="col-span-1 md:col-span-5 lg:col-span-4">
                <div className="bg-gray-200 rounded-2xl aspect-[2/3] w-full shadow-lg relative overflow-hidden group">
                  <div className="w-full h-full bg-gradient-to-br from-gray-200 to-gray-300 group-hover:scale-105 transition-transform duration-500"></div>
                  {book.discount && (
                    <div className="absolute top-4 left-4 bg-red-500 text-white text-sm font-bold px-3 py-1.5 rounded-lg shadow-md z-10">
                      {book.discount}% OFF
                    </div>
                  )}
                </div>
              </div>
              <div className="col-span-1 md:col-span-7 lg:col-span-8">
                <h1 className="text-2xl md:text-3xl lg:text-4xl font-extrabold mb-3 text-dark leading-tight">
                  {book.title}
                </h1>
                <div className="flex flex-wrap items-center gap-4 mb-6 text-sm">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={18}
                        className={
                          i < Math.floor(book.rating || 4)
                            ? "fill-[#FF974A] text-[#FF974A]"
                            : "fill-gray-200 text-gray-200"
                        }
                      />
                    ))}
                  </div>
                  <span className="font-bold text-lg text-dark">{book.rating || 4.0}</span>
                  <span className="text-gray border-l border-gray-200 pl-4">
                    <span className="font-bold text-dark">{book.reviews_count || book.reviews || 0}</span> Ulasan
                  </span>
                  <span className="text-gray border-l border-gray-200 pl-4 hidden sm:inline">
                    <span className="font-bold text-dark">{Math.floor(Math.random() * 500) + 100}k</span>{" "}
                    Terjual
                  </span>
                </div>
                <p className="text-gray leading-relaxed mb-8 text-[15px]">
                  {book.description ||
                    "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur."}
                </p>
                <div className="flex items-center gap-4 mb-8 pb-8 border-b border-gray-100">
                  <div className="w-14 h-14 bg-gray-200 rounded-full flex-shrink-0"></div>
                  <div>
                    <div className="font-bold text-lg text-dark">{book.author || book.author_brand}</div>
                    <div className="text-sm text-gray">Penulis & Pengarang</div>
                  </div>
                  <button className="ml-auto text-primary font-bold text-sm border border-primary px-4 py-2 rounded-xl hover:bg-primary hover:text-white transition-colors">
                    Lihat Profil
                  </button>
                </div>
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 mb-8">
                  <div className="flex items-baseline gap-3 min-w-[30%]">
                    <span className="text-3xl md:text-4xl font-extrabold text-primary">
                      {formatCurrency(book.price)}
                    </span>
                    {book.originalPrice && (
                      <span className="text-lg text-gray line-through decoration-red-500/50 decoration-2">
                        {formatCurrency(book.originalPrice)}
                      </span>
                    )}
                  </div>
                </div>
                <div className="flex flex-wrap md:flex-nowrap gap-4 w-full items-center">
                  <div className="flex items-center gap-4 bg-gray-50 rounded-xl px-4 py-2 border border-gray-200 w-fit">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-white hover:shadow-sm transition-all text-dark">
                      <Minus size={18} />
                    </button>
                    <span className="w-8 text-center font-bold text-lg">{quantity}</span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-white hover:shadow-sm transition-all text-dark">
                      <Plus size={18} />
                    </button>
                  </div>
                  <button
                    onClick={handleAddToCart}
                    className="w-14 h-14 bg-white border-2 border-primary/20 text-primary rounded-xl flex items-center justify-center hover:bg-primary hover:text-white transition-all flex-shrink-0"
                    title="Add to Cart">
                    <ShoppingCart size={24} />
                  </button>
                  <button
                    onClick={handleBuyNow}
                    className="flex-1 min-w-[160px] bg-primary text-white py-3.5 md:py-4 rounded-xl font-bold text-base md:text-lg hover:bg-opacity-90 hover:shadow-lg hover:shadow-primary/20 hover:-translate-y-1 transition-all flex items-center justify-center gap-2 active:scale-95">
                    Beli Sekarang
                  </button>
                  <button
                    onClick={handleToggleWishlist}
                    className={`w-14 h-14 border rounded-xl flex items-center justify-center transition-colors flex-shrink-0 ${isInWishlist
                      ? "border-red-500 bg-red-50 text-red-500"
                      : "border-gray-200 hover:border-red-200 hover:bg-red-50 hover:text-red-500"
                      }`}>
                    <Heart size={24} fill={isInWishlist ? "currentColor" : "none"} />
                  </button>
                </div>
                <div className="flex flex-wrap gap-3 mt-8">
                  <div className="flex items-center gap-2 text-[13px] font-bold text-gray bg-gray-50 px-3 py-1.5 rounded-lg">
                    <Share2 size={14} /> Bagikan
                  </div>
                  <div className="flex items-center gap-2 text-[13px] font-bold text-green-600 bg-green-50 px-3 py-1.5 rounded-lg">
                    Stok Tersedia
                  </div>
                  <div className="flex items-center gap-2 text-[13px] font-bold text-blue-600 bg-blue-50 px-3 py-1.5 rounded-lg">
                    Gratis Ongkir
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-[24px] p-6 md:p-8 shadow-sm border border-gray-100 mb-12">
              <div className="flex gap-8 border-b border-gray-200 mb-8 overflow-x-auto scollbar-hide">
                <button
                  onClick={() => setActiveTab("details")}
                  className={`pb-4 text-lg font-bold transition-all whitespace-nowrap ${activeTab === "details"
                    ? "text-primary border-b-[3px] border-primary"
                    : "text-gray hover:text-dark"
                    }`}>
                  Detail Produk
                </button>
                <button
                  onClick={() => setActiveTab("reviews")}
                  className={`pb-4 text-lg font-bold transition-all whitespace-nowrap ${activeTab === "reviews"
                    ? "text-primary border-b-[3px] border-primary"
                    : "text-gray hover:text-dark"
                    }`}>
                  Ulasan Pelanggan
                </button>
              </div>
              {activeTab === "details" && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-fade-in">
                  <div className="space-y-6">
                    <div>
                      <div className="text-xs uppercase font-bold text-gray mb-1 tracking-wider">
                        Judul Buku
                      </div>
                      <div className="font-medium text-dark text-lg">{book.title}</div>
                    </div>
                    <div>
                      <div className="text-xs uppercase font-bold text-gray mb-1 tracking-wider">
                        Penulis
                      </div>
                      <div className="font-medium text-dark text-lg">{book.author || book.author_brand}</div>
                    </div>
                    <div>
                      <div className="text-xs uppercase font-bold text-gray mb-1 tracking-wider">
                        ISBN
                      </div>
                      <div className="font-medium text-dark">
                        1-234567-89-0 (ISBN-10) / 1-23-456789-0 (ISBN-13)
                      </div>
                    </div>
                  </div>
                  <div className="space-y-6">
                    <div>
                      <div className="text-xs uppercase font-bold text-gray mb-1 tracking-wider">
                        Penerbit
                      </div>
                      <div className="font-medium text-dark text-lg">Gramedia Pustaka Utama</div>
                    </div>
                    <div>
                      <div className="text-xs uppercase font-bold text-gray mb-1 tracking-wider">
                        Tanggal Publikasi
                      </div>
                      <div className="font-medium text-dark text-lg">August 10th, 2023</div>
                    </div>
                    <div>
                      <div className="text-xs uppercase font-bold text-gray mb-2 tracking-wider">
                        Tags
                      </div>
                      <div className="flex gap-2 flex-wrap">
                        {book.tags?.map((tag) => (
                          <span
                            key={tag}
                            className="px-3 py-1 bg-[#F1F0FF] text-primary text-xs font-bold rounded-lg uppercase tracking-wide">
                            {tag}
                          </span>
                        )) || (
                            <>
                              <span className="px-3 py-1 bg-[#F1F0FF] text-primary text-xs font-bold rounded-lg uppercase tracking-wide">
                                Drama
                              </span>
                              <span className="px-3 py-1 bg-[#F1F0FF] text-primary text-xs font-bold rounded-lg uppercase tracking-wide">
                                Fiction
                              </span>
                              <span className="px-3 py-1 bg-[#F1F0FF] text-primary text-xs font-bold rounded-lg uppercase tracking-wide">
                                Best Seller
                              </span>
                            </>
                          )}
                      </div>
                    </div>
                  </div>
                </div>
              )}
              {activeTab === "reviews" && (
                <div className="animate-fade-in">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-8 pb-8 border-b border-gray-100">
                    <div className="col-span-1 lg:col-span-5">
                      <h3 className="font-bold text-xl mb-4 text-dark">Ringkasan Rating</h3>
                      <div className="flex items-end gap-4 mb-6">
                        <div className="text-6xl font-extrabold text-dark leading-none">{avgRating}</div>
                        <div className="mb-1">
                          <div className="flex gap-1 mb-1">
                            {[...Array(5)].map((_, i) => (
                              <Star key={i} size={18} className="fill-[#FF974A] text-[#FF974A]" />
                            ))}
                          </div>
                          <p className="text-sm text-gray font-medium">Berdasarkan 21 ulasan</p>
                        </div>
                      </div>
                      <div className="space-y-3">
                        {ratingBreakdown.map((item) => (
                          <div key={item.stars} className="flex items-center gap-3">
                            <span className="text-sm font-bold w-3">{item.stars}</span>
                            <Star size={14} className="fill-gray-300 text-gray-300" />
                            <div className="flex-1 bg-gray-100 rounded-full h-2.5 overflow-hidden">
                              <div
                                className="bg-[#FF974A] h-full rounded-full"
                                style={{ width: `${item.percentage}%` }}></div>
                            </div>
                            <span className="text-xs text-gray w-8 text-right font-medium">
                              {item.percentage}%
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="col-span-1 lg:col-span-7">
                      <div className="flex items-center justify-between mb-6">
                        <h3 className="font-bold text-xl text-dark">Ulasan Pelanggan</h3>
                        <select className="px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm font-medium focus:outline-none focus:border-primary">
                          <option>Terbaru</option>
                          <option>Rating Tertinggi</option>
                          <option>Rating Terendah</option>
                        </select>
                      </div>
                      <div className="space-y-6">
                        {reviews.map((review, i) => (
                          <div
                            key={i}
                            className="flex gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors">
                            <div className="w-12 h-12 bg-gray-200 rounded-full overflow-hidden flex-shrink-0 ring-2 ring-white shadow-sm">
                              <img
                                src={review.avatar}
                                alt={review.name}
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <div className="flex-1">
                              <div className="flex items-center justify-between mb-2">
                                <h4 className="font-bold text-dark">{review.name}</h4>
                                <span className="text-xs text-gray font-medium">{review.date}</span>
                              </div>
                              <div className="flex gap-0.5 mb-3">
                                {[...Array(5)].map((_, s) => (
                                  <Star
                                    key={s}
                                    size={14}
                                    className={
                                      s < Math.floor(review.rating)
                                        ? "fill-[#FF974A] text-[#FF974A]"
                                        : "fill-gray-200 text-gray-200"
                                    }
                                  />
                                ))}
                              </div>
                              <p className="text-sm text-gray leading-relaxed">{review.text}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                      <button className="w-full mt-6 py-3 border border-gray-200 text-dark font-bold rounded-xl hover:bg-gray-50 transition-colors text-sm">
                        Muat Lebih Banyak Ulasan
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
          <aside className="col-span-1 lg:col-span-4 space-y-8">
            <div className="bg-white rounded-[24px] p-6 shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-dark">Buku Terkait</h3>
                <Link to="/bookstore" className="text-primary text-xs font-bold hover:underline">
                  Lihat Semua
                </Link>
              </div>
              <div className="space-y-5">
                {relatedBooks.map((relatedBook) => (
                  <Link
                    to={`/book/${relatedBook.id}`}
                    key={relatedBook.id}
                    className="flex gap-4 p-3 rounded-2xl hover:bg-gray-50 transition-all group">
                    <div className="w-20 aspect-[2/3] bg-gray-200 rounded-xl flex-shrink-0 overflow-hidden relative shadow-sm">
                      <div className="w-full h-full group-hover:scale-110 transition-transform duration-500 bg-gray-300"></div>
                    </div>
                    <div className="flex-1 py-1">
                      <h4 className="font-bold text-[15px] mb-1 line-clamp-2 text-dark group-hover:text-primary transition-colors">
                        {relatedBook.title}
                      </h4>
                      <div className="flex items-center gap-1 mb-2">
                        <Star size={12} className="fill-[#FF974A] text-[#FF974A]" />
                        <span className="text-xs font-bold text-dark">{relatedBook.rating || 4.7}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="font-bold text-primary">{formatCurrency(relatedBook.price)}</div>
                        {relatedBook.originalPrice && (
                          <span className="text-xs text-gray line-through decoration-red-500/50">
                            {formatCurrency(relatedBook.originalPrice)}
                          </span>
                        )}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
            <div className="bg-[#FFF5EC] rounded-[24px] p-8 text-center relative overflow-hidden group">
              <div className="relative z-10">
                <h4 className="font-bold text-2xl text-dark mb-2">Penawaran Spesial!</h4>
                <p className="text-sm text-gray mb-6">Dapatkan diskon 20% untuk pembelian pertamamu.</p>
                <button className="bg-[#FF974A] text-white px-6 py-3 rounded-xl font-bold text-sm shadow-lg shadow-orange-500/20 hover:scale-105 transition-transform">
                  Klaim Sekarang
                </button>
              </div>
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#FFE4CC] rounded-bl-full opacity-50 -mr-8 -mt-8"></div>
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-[#FFD4A8] rounded-tr-full opacity-30 -ml-4 -mb-4"></div>
            </div>
          </aside>
        </div>
        <section className="mt-16 mb-24">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
            <h2 className="text-2xl md:text-3xl font-bold text-dark">Mungkin Anda juga suka</h2>
            <Link
              to="/bookstore"
              className="text-primary font-bold text-sm flex items-center gap-1 hover:underline">
              Lihat Semua <ArrowRight size={16} />
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 md:gap-6">
            {recommendedBooks.map((saleBook) => (
              <Link to={`/book/${saleBook.id}`} key={saleBook.id} className="relative group block">
                <div className="bg-gray-200 rounded-xl aspect-[2/3] mb-3 relative overflow-hidden group-hover:shadow-lg transition-all duration-300">
                  <div className="w-full h-full group-hover:scale-105 transition-transform duration-500 bg-gray-300"></div>
                  {saleBook.discount && (
                    <div className="absolute top-2 left-2 bg-[#FF754C] text-white text-[10px] font-bold px-2 py-0.5 rounded shadow-sm">
                      {saleBook.discount}%
                    </div>
                  )}
                </div>
                <h4 className="font-bold text-sm mb-1 truncate text-dark group-hover:text-primary transition-colors">
                  {saleBook.title}
                </h4>
                <div className="flex items-center gap-1 mb-2">
                  <Star size={12} className="fill-[#FF974A] text-[#FF974A]" />
                  <span className="text-xs font-bold text-dark">{saleBook.rating || 4.7}</span>
                </div>
                <div className="flex gap-2 items-baseline">
                  <span className="font-bold text-dark text-[15px]">
                    {formatCurrency(saleBook.price)}
                  </span>
                  {saleBook.originalPrice && (
                    <span className="text-xs text-gray line-through decoration-red-500/50">
                      {formatCurrency(saleBook.originalPrice)}
                    </span>
                  )}
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
export default BookDetailPage;
