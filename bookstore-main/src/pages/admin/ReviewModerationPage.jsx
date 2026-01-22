import { useState, useEffect } from "react";
import { dummyReviews } from "../../services/dataService";
import { Search, Star, Check, X, Trash2, Filter, MessageSquare } from "lucide-react";
import { useToast } from "../../context/ToastContext";
import ConfirmationModal from "../../components/ui/ConfirmationModal";

const ReviewModerationPage = () => {
  const [reviews, setReviews] = useState([]);
  const [filteredReviews, setFilteredReviews] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("Semua"); // Semua, Pending, Disetujui, Ditolak
  const [confirmModal, setConfirmModal] = useState({
    isOpen: false,
    title: "",
    message: "",
    confirmText: "",
    cancelText: "",
    onConfirm: () => {},
  });

  const toast = useToast();

  useEffect(() => {
    setReviews(dummyReviews);
    setFilteredReviews(dummyReviews);
  }, []);

  useEffect(() => {
    let result = reviews;

    // Filter by Status
    if (filterStatus !== "Semua") {
      result = result.filter((r) => r.status === filterStatus);
    }

    // Filter by Search
    if (searchTerm) {
      const lower = searchTerm.toLowerCase();
      result = result.filter(
        (r) =>
          r.user.name.toLowerCase().includes(lower) ||
          r.product.title.toLowerCase().includes(lower) ||
          r.comment.toLowerCase().includes(lower)
      );
    }

    setFilteredReviews(result);
  }, [searchTerm, filterStatus, reviews]);

  const executeAction = (id, action) => {
    if (action === "Delete") {
      setReviews(reviews.filter((r) => r.id !== id));
      toast.success("Ulasan dihapus");
    } else {
      setReviews(reviews.map((r) => (r.id === id ? { ...r, status: action } : r)));
      toast.success(`Ulasan ditandai sebagai ${action}`);
    }
  };

  const handleAction = (id, action) => {
    // action: 'Approved', 'Rejected', 'Delete'
    if (action === "Delete") {
      setConfirmModal({
        isOpen: true,
        title: "Hapus Ulasan",
        message: "Apakah Anda yakin ingin menghapus ulasan ini?",
        confirmText: "Hapus",
        cancelText: "Batal",
        onConfirm: () => executeAction(id, action),
      });
    } else {
      executeAction(id, action);
    }
  };

  const StatusBadge = ({ status }) => {
    const styles = {
      Pending: "bg-yellow-50 text-yellow-600 border-yellow-100",
      Disetujui: "bg-purple-50 text-purple-600 border-purple-100",
      Ditolak: "bg-red-50 text-red-600 border-red-100",
    };
    return (
      <span
        className={`px-2.5 py-1 rounded-lg text-xs font-bold border ${
          styles[status] || styles.Pending
        }`}>
        {status}
      </span>
    );
  };

  return (
    <div className="font-sans">
      <ConfirmationModal
        isOpen={confirmModal.isOpen}
        onClose={() => setConfirmModal({ ...confirmModal, isOpen: false })}
        onConfirm={confirmModal.onConfirm}
        title={confirmModal.title}
        message={confirmModal.message}
        confirmText={confirmModal.confirmText}
        cancelText={confirmModal.cancelText}
      />
      {/* Header */}
      <div className="bg-white p-4 rounded-3xl shadow-sm border border-gray-100 mb-6 flex flex-col md:flex-row gap-4 justify-between items-center">
        <div className="flex-1 w-full md:w-auto flex items-center gap-4 bg-gray-50 px-4 py-3 rounded-2xl border border-transparent focus-within:bg-white focus-within:border-gray-200 transition-all">
          <Search className="text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Cari Ulasan..."
            className="bg-transparent border-none outline-none w-full text-sm font-medium text-gray-700 placeholder:text-gray-400"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto">
          {["Semua", "Pending", "Disetujui", "Ditolak"].map((status) => (
            <button
              key={status}
              onClick={() => setFilterStatus(status)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all border ${
                filterStatus === status
                  ? "bg-gray-900 text-white border-gray-900 shadow-lg"
                  : "bg-white text-gray-500 border-gray-200 hover:bg-gray-50"
              }`}>
              {status}
            </button>
          ))}
        </div>
      </div>

      {/* Stats Cards (Optional) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-5 rounded-3xl border border-gray-100 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-yellow-50 flex items-center justify-center text-yellow-600">
            <Filter size={24} />
          </div>
          <div>
            <p className="text-gray-400 text-xs font-bold uppercase tracking-wider">Pending</p>
            <p className="text-2xl font-bold text-gray-900">
              {reviews.filter((r) => r.status === "Pending").length}
            </p>
          </div>
        </div>
        <div className="bg-white p-5 rounded-3xl border border-gray-100 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-purple-50 flex items-center justify-center text-purple-600">
            <Check size={24} />
          </div>
          <div>
            <p className="text-gray-400 text-xs font-bold uppercase tracking-wider">Disetujui</p>
            <p className="text-2xl font-bold text-gray-900">
              {reviews.filter((r) => r.status === "Disetujui").length}
            </p>
          </div>
        </div>
        <div className="bg-white p-5 rounded-3xl border border-gray-100 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-600">
            <MessageSquare size={24} />
          </div>
          <div>
            <p className="text-gray-400 text-xs font-bold uppercase tracking-wider">Total Ulasan</p>
            <p className="text-2xl font-bold text-gray-900">{reviews.length}</p>
          </div>
        </div>
      </div>

      {/* Review List */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredReviews.map((review) => (
          <div
            key={review.id}
            className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center gap-3">
                <img
                  src={review.user.avatar}
                  className="w-10 h-10 rounded-full border border-gray-100"
                  alt=""
                />
                <div>
                  <p className="text-sm font-bold text-gray-900">{review.user.name}</p>
                  <p className="text-xs text-gray-400">{review.date}</p>
                </div>
              </div>
              <StatusBadge status={review.status} />
            </div>

            <div className="mb-4 bg-gray-50 p-3 rounded-2xl flex items-center gap-3">
              <img src={review.product.image} className="w-10 h-14 object-cover rounded-md" alt="" />
              <div>
                <p className="text-xs font-bold text-gray-900">{review.product.title}</p>
                <div className="flex text-yellow-400 mt-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={12}
                      fill={i < review.rating ? "currentColor" : "none"}
                      className={i < review.rating ? "" : "text-gray-300"}
                    />
                  ))}
                </div>
              </div>
            </div>

            <p className="text-sm text-gray-600 italic mb-6">"{review.comment}"</p>

            <div className="flex items-center gap-2 border-t border-gray-50 pt-4">
              {review.status !== "Disetujui" && (
                <button
                  onClick={() => handleAction(review.id, "Disetujui")}
                  className="flex-1 py-2.5 rounded-xl bg-purple-50 text-purple-700 font-bold text-xs hover:bg-purple-100 flex items-center justify-center gap-2">
                  <Check size={16} /> Setujui
                </button>
              )}
              {review.status !== "Ditolak" && (
                <button
                  onClick={() => handleAction(review.id, "Ditolak")}
                  className="flex-1 py-2.5 rounded-xl bg-gray-50 text-gray-700 font-bold text-xs hover:bg-gray-100 flex items-center justify-center gap-2">
                  <X size={16} /> Tolak
                </button>
              )}
              <button
                onClick={() => handleAction(review.id, "Delete")}
                className="p-2.5 rounded-xl bg-red-50 text-red-600 hover:bg-red-100 transition-colors">
                <Trash2 size={18} />
              </button>
            </div>
          </div>
        ))}

        {filteredReviews.length === 0 && (
          <div className="col-span-full py-20 text-center">
            <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
              <MessageSquare className="text-gray-300" size={32} />
            </div>
            <h3 className="text-gray-900 font-bold">Tidak Ada Ulasan Ditemukan</h3>
            <p className="text-gray-400 text-sm">Coba sesuaikan pencarian atau filter Anda.</p>
          </div>
        )}
      </div>
    </div>
  );
};
export default ReviewModerationPage;
