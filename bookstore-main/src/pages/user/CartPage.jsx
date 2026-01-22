import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import { useToast } from "../../context/ToastContext";
import { formatCurrency, getBooks } from "../../services/dataService";
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight } from "lucide-react";
import ConfirmationModal from "../../components/ui/ConfirmationModal";
import BookCard from "../../components/common/BookCard";
const CartPage = () => {
  const { cart, removeFromCart, updateQuantity, clearCart } = useCart();
  const navigate = useNavigate();
  const toast = useToast();
  const [selectedItems, setSelectedItems] = useState([]);
  const [confirmModal, setConfirmModal] = useState({
    isOpen: false,
    type: null, // "single" | "all"
    id: null,
    title: "",
    message: "",
  });
  const toggleSelection = (id) => {
    setSelectedItems((prev) =>
      prev.includes(id) ? prev.filter((itemId) => itemId !== id) : [...prev, id],
    );
  };
  const toggleSelectAll = () => {
    if (selectedItems.length === cart.length) {
      setSelectedItems([]);
    } else {
      setSelectedItems(cart.map((item) => item.id));
    }
  };
  const requestRemoveItem = (item) => {
    setConfirmModal({
      isOpen: true,
      type: "single",
      id: item.id,
      title: "Hapus Item?",
      message: `Apakah Anda yakin ingin menghapus "${item.title}" dari keranjang?`,
    });
  };
  const requestClearCart = () => {
    setConfirmModal({
      isOpen: true,
      type: "all",
      id: null,
      title: "Hapus Semua Item?",
      message:
        "Apakah Anda yakin ingin menghapus semua item dari keranjang Anda? Tindakan ini tidak dapat dibatalkan.",
    });
  };
  const handleConfirmAction = () => {
    if (confirmModal.type === "single") {
      removeFromCart(confirmModal.id);
      if (selectedItems.includes(confirmModal.id)) {
        setSelectedItems((prev) => prev.filter((id) => id !== confirmModal.id));
      }
    } else if (confirmModal.type === "all") {
      clearCart();
      setSelectedItems([]);
    }
    setConfirmModal({ ...confirmModal, isOpen: false });
  };
  const selectedCartItems = cart.filter((item) => selectedItems.includes(item.id));
  const subtotal = selectedCartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const tax = subtotal * 0.11; // 11% tax
  const shipping = selectedCartItems.length > 0 ? 15000 : 0;
  const total = subtotal + tax + shipping;
  const handleCheckout = () => {
    if (selectedCartItems.length === 0) {
      if (selectedCartItems.length === 0) {
        toast.warning("Pilih minimal satu barang untuk di-checkout!");
        return;
      }
      return;
    }
    navigate("/checkout", { state: { items: selectedCartItems } });
  };
  const [recommendedBooks, setRecommendedBooks] = useState([]);

  useState(() => {
    const fetchRecommended = async () => {
      const data = await getBooks();
      setRecommendedBooks(data.slice(0, 4));
    };
    fetchRecommended();
  }, []);

  if (cart.length === 0) {
    return (
      <div className="bg-[#FCFCFD] min-h-screen">
        <div className="container mx-auto max-w-[1200px] px-6 py-16">
          <div className="text-center py-20">
            <div className="w-32 h-32 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <ShoppingBag size={64} className="text-gray-400" />
            </div>
            <h2 className="text-3xl font-bold mb-4">Keranjang Belanja Kosong</h2>
            <p className="text-gray mb-8">Belum ada produk yang ditambahkan ke keranjang</p>
            <Link
              to="/bookstore"
              className="inline-flex items-center gap-2 bg-primary text-white px-8 py-4 rounded-xl font-bold hover:bg-opacity-90 transition">
              Mulai Belanja <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </div>
    );
  }
  return (
    <div className="bg-[#FCFCFD] min-h-screen">
      <div className="container mx-auto max-w-[1400px] px-6 py-8">
        <ConfirmationModal
          isOpen={confirmModal.isOpen}
          onClose={() => setConfirmModal({ ...confirmModal, isOpen: false })}
          onConfirm={handleConfirmAction}
          title={confirmModal.title}
          message={confirmModal.message}
          confirmText="Hapus"
          cancelText="Batal"
        />
        <div className="text-sm text-gray mb-8">
          <Link to="/" className="hover:text-primary">
            Home
          </Link>{" "}
          /<span className="text-dark font-medium"> Keranjang Belanja</span>
        </div>
        <h1 className="text-4xl font-bold mb-8">Keranjang Belanja</h1>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="col-span-1 lg:col-span-8 order-2 lg:order-1">
            <div className="bg-white rounded-2xl p-4 md:p-6 shadow-sm">
              <div className="flex justify-between items-center mb-6 pb-4 border-b border-gray-100">
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={selectedItems.length === cart.length && cart.length > 0}
                    onChange={toggleSelectAll}
                    className="w-5 h-5 rounded border-gray-300 text-primary focus:ring-primary"
                  />
                  <h2 className="text-lg md:text-xl font-bold">Pilih Semua ({cart.length})</h2>
                </div>
                <button
                  onClick={requestClearCart}
                  className="text-red-500 hover:text-red-600 text-sm font-medium">
                  Hapus Semua
                </button>
              </div>
              <div className="space-y-4">
                {cart.map((item) => (
                  <div
                    key={item.id}
                    className={`flex gap-3 sm:gap-4 p-3 sm:p-4 rounded-xl transition border ${selectedItems.includes(item.id)
                      ? "border-primary bg-primary/5"
                      : "border-transparent hover:bg-gray-50 bg-white shadow-sm sm:shadow-none sm:bg-gray-50/50"
                      }`}>
                    {/* Checkbox & Image Group */}
                    <div className="flex items-start gap-3 flex-shrink-0">
                      <div className="mt-8 sm:mt-1">
                        <input
                          type="checkbox"
                          checked={selectedItems.includes(item.id)}
                          onChange={() => toggleSelection(item.id)}
                          className="w-4 h-4 sm:w-5 sm:h-5 rounded border-gray-300 text-primary focus:ring-primary"
                        />
                      </div>
                      <Link
                        to={`/book/${item.id}`}
                        className="w-20 h-28 sm:w-24 sm:h-32 bg-[#C4C4C4] rounded-lg shadow-sm hover:opacity-80 transition bg-cover bg-center border border-gray-200"
                        style={{ backgroundImage: `url(${item.image})` }}></Link>
                    </div>

                    {/* Content Group */}
                    <div className="flex-1 flex flex-col justify-between min-w-0">
                      <div className="mb-2">
                        <Link to={`/book/${item.id}`}>
                          <h3 className="font-bold text-sm sm:text-lg mb-1 hover:text-primary transition cursor-pointer line-clamp-2 leading-tight">
                            {item.title}
                          </h3>
                        </Link>
                        <p className="text-xs sm:text-sm text-gray mb-1 truncate">{item.author}</p>
                        <span className="text-[10px] sm:text-xs bg-[#F1F0FF] text-primary px-2 py-0.5 rounded font-medium inline-block">
                          {item.category}
                        </span>
                      </div>

                      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-2 sm:gap-0 mt-auto">
                        <div>
                          {item.originalPrice && (
                            <div className="text-[10px] sm:text-xs text-gray line-through">
                              {formatCurrency(item.originalPrice)}
                            </div>
                          )}
                          <div className="text-base sm:text-xl font-bold text-primary">
                            {formatCurrency(item.price)}
                          </div>
                        </div>

                        <div className="flex items-center gap-3 self-end sm:self-auto">
                          {/* Trash Button Mobile - positioned near quantity or separate? Let's keep it grouped */}
                          <div className="flex items-center gap-2 bg-gray-50 rounded-lg px-2 py-1 border border-gray-200">
                            <button
                              onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))}
                              className="w-6 h-6 sm:w-7 sm:h-7 rounded flex items-center justify-center hover:bg-gray-200 active:scale-95 transition">
                              <Minus size={14} />
                            </button>
                            <span className="w-6 sm:w-8 text-center font-medium text-xs sm:text-sm">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className="w-6 h-6 sm:w-7 sm:h-7 rounded flex items-center justify-center hover:bg-gray-200 active:scale-95 transition">
                              <Plus size={14} />
                            </button>
                          </div>
                          <button
                            onClick={() => requestRemoveItem(item)}
                            className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-400 hover:text-red-500 hover:bg-red-50 transition">
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="hidden lg:block col-span-4 order-1 lg:order-2">
            <div className="bg-white rounded-2xl p-6 shadow-sm sticky top-24">
              <h2 className="text-xl font-bold mb-6">Ringkasan Pesanan</h2>
              <div className="space-y-4 mb-6 pb-6 border-b border-gray-100">
                <div className="flex justify-between text-sm">
                  <span className="text-gray">Subtotal ({selectedCartItems.length} item)</span>
                  <span className="font-medium">{formatCurrency(subtotal)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray">Pajak (11%)</span>
                  <span className="font-medium">{formatCurrency(tax)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray">Biaya Pengiriman</span>
                  <span className="font-medium">{formatCurrency(shipping)}</span>
                </div>
              </div>
              <div className="flex justify-between items-center mb-6">
                <span className="text-lg font-bold">Total</span>
                <span className="text-3xl font-bold text-primary">{formatCurrency(total)}</span>
              </div>
              <button
                onClick={handleCheckout}
                disabled={selectedCartItems.length === 0}
                className="w-full bg-primary text-white py-4 rounded-xl font-bold text-lg hover:bg-opacity-90 transition flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed">
                Lanjut ke Checkout <ArrowRight size={20} />
              </button>
              <Link
                to="/bookstore"
                className="block text-center text-primary font-medium text-sm mt-4 hover:underline">
                Lanjut Belanja
              </Link>
              <div className="mt-6 pt-6 border-t border-gray-100">
                <h3 className="font-bold mb-3 text-sm">Metode Pembayaran</h3>
                <div className="flex gap-2 flex-wrap">
                  <div className="px-3 py-2 bg-gray-50 rounded text-xs font-medium">QRIS</div>
                  <div className="px-3 py-2 bg-gray-50 rounded text-xs font-medium">Credit Card</div>
                  <div className="px-3 py-2 bg-gray-50 rounded text-xs font-medium">Bank Transfer</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Fixed Bottom Checkout Bar */}
        <div className="lg:hidden fixed bottom-[70px] left-0 right-0 bg-white border-t border-gray-100 p-4 shadow-[0_-4px_20px_rgba(0,0,0,0.05)] z-40 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={selectedItems.length === cart.length && cart.length > 0}
              onChange={toggleSelectAll}
              id="selectAllMobile"
              className="w-4 h-4 rounded border-gray-300 text-primary focus:ring-primary"
            />
            <label htmlFor="selectAllMobile" className="text-sm text-gray-500 font-medium">
              Semua
            </label>
          </div>

          <div className="flex items-center gap-3">
            <div className="text-right">
              <div className="text-[10px] text-gray-500 font-bold">Total Harga</div>
              <div className="text-[15px] font-bold text-primary leading-tight">
                {formatCurrency(total)}
              </div>
            </div>
            <button
              onClick={handleCheckout}
              disabled={selectedCartItems.length === 0}
              className="bg-primary text-white px-6 py-2.5 rounded-lg font-bold text-sm hover:bg-opacity-90 transition disabled:opacity-50 disabled:cursor-not-allowed">
              Beli ({selectedCartItems.length})
            </button>
          </div>
        </div>

        {/* Spacer for Mobile Bottom Bar */}
        <div className="lg:hidden h-24"></div>
        <div className="mt-20 border-t border-gray-100 pt-12">
          <h2 className="text-2xl font-bold mb-8">Mungkin Anda Suka</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {recommendedBooks.map((book) => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
export default CartPage;
