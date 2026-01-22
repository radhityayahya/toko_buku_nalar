import { useState, useEffect } from "react";
import { dummyBanners } from "../../services/dataService";
import {
  Search,
  Plus,
  Image as ImageIcon,
  MoreHorizontal,
  Edit,
  Trash2,
  Eye,
  EyeOff,
  MoveUp,
  MoveDown,
  ExternalLink,
  X,
  XCircle,
} from "lucide-react";
import { useToast } from "../../context/ToastContext";
import ConfirmationModal from "../../components/ui/ConfirmationModal";

const CMSPage = () => {
  const [banners, setBanners] = useState([]);
  const [selectedBanner, setSelectedBanner] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [openMenuId, setOpenMenuId] = useState(null);
  const [editingBanner, setEditingBanner] = useState(null);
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
    setBanners(dummyBanners);
    // Removed auto-select as requested
    // if (dummyBanners.length > 0) setSelectedBanner(dummyBanners[0]);
  }, []);

  const executeDelete = (id) => {
    const updated = banners.filter((b) => b.id !== id);
    setBanners(updated);
    if (selectedBanner?.id === id) setSelectedBanner(null);
    toast.success("Banner berhasil dihapus");
  };

  const handleDelete = (id) => {
    setOpenMenuId(null);
    setConfirmModal({
      isOpen: true,
      title: "Hapus Banner",
      message: "Apakah Anda yakin ingin menghapus banner ini?",
      confirmText: "Hapus",
      cancelText: "Batal",
      onConfirm: () => executeDelete(id),
    });
  };

  const toggleStatus = (banner) => {
    const newStatus = banner.status === "Active" ? "Inactive" : "Active";
    const updated = banners.map((b) => (b.id === banner.id ? { ...b, status: newStatus } : b));
    setBanners(updated);
    setSelectedBanner({ ...banner, status: newStatus });
    toast.success(`Banner sekarang ${newStatus === "Active" ? "Aktif" : "Tidak Aktif"}`);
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
            placeholder="Cari Banner..."
            className="bg-transparent border-none outline-none w-full text-sm font-medium text-gray-700 placeholder:text-gray-400"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <button
          onClick={() =>
            setEditingBanner({
              id: "new",
              title: "",
              subtitle: "",
              image: "",
              link: "",
              status: "Active",
            })
          }
          className="bg-gray-900 text-white px-6 py-3 rounded-2xl font-bold text-sm shadow-lg hover:bg-black transition-all flex items-center gap-2">
          <Plus size={18} /> Tambah Banner
        </button>
      </div>

      {/* Add/Edit Modal */}
      {editingBanner && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-3xl w-full max-w-lg overflow-hidden flex flex-col max-h-[90vh]">
            <div className="p-6 border-b border-gray-100 flex justify-between items-center">
              <h3 className="text-lg font-bold text-gray-900">
                {editingBanner.id === "new" ? "Tambah Banner Baru" : "Edit Banner"}
              </h3>
              <button
                onClick={() => setEditingBanner(null)}
                className="p-2 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100">
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase mb-2">
                  Judul Banner
                </label>
                <input
                  type="text"
                  value={editingBanner.title}
                  onChange={(e) => setEditingBanner({ ...editingBanner, title: e.target.value })}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm font-bold text-gray-900 focus:bg-white focus:border-purple-500 outline-none"
                  placeholder="Contoh: Diskon Spesial Hari Ini"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Sub-judul</label>
                <input
                  type="text"
                  value={editingBanner.subtitle}
                  onChange={(e) => setEditingBanner({ ...editingBanner, subtitle: e.target.value })}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm font-medium text-gray-900 focus:bg-white focus:border-purple-500 outline-none"
                  placeholder="Contoh: Dapatkan potongan hingga 50%"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase mb-2">
                  URL Gambar
                </label>
                <input
                  type="text"
                  value={editingBanner.image}
                  onChange={(e) => setEditingBanner({ ...editingBanner, image: e.target.value })}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm font-medium text-gray-900 focus:bg-white focus:border-purple-500 outline-none"
                  placeholder="https://example.com/image.jpg"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase mb-2">
                  Link Tujuan
                </label>
                <input
                  type="text"
                  value={editingBanner.link}
                  onChange={(e) => setEditingBanner({ ...editingBanner, link: e.target.value })}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm font-medium text-gray-900 focus:bg-white focus:border-purple-500 outline-none"
                  placeholder="/products/category"
                />
              </div>
            </div>

            <div className="p-6 border-t border-gray-100 bg-gray-50 flex gap-3 justify-end">
              <button
                onClick={() => setEditingBanner(null)}
                className="px-6 py-2.5 rounded-xl border border-gray-200 text-gray-600 font-bold text-xs hover:bg-gray-100">
                Batal
              </button>
              <button
                onClick={() => {
                  // Save logic would go here
                  if (editingBanner.id === "new") {
                    setBanners([...banners, { ...editingBanner, id: Date.now(), status: "Active" }]);
                    toast.success("Banner baru ditambahkan");
                  } else {
                    setBanners(banners.map((b) => (b.id === editingBanner.id ? editingBanner : b)));
                    toast.success("Banner berhasil diperbarui");
                  }
                  setEditingBanner(null);
                }}
                className="px-6 py-2.5 rounded-xl bg-gray-900 text-white font-bold text-xs hover:bg-black shadow-lg">
                Simpan Banner
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-12 gap-6 items-start relative">
        {/* List */}
        <div
          className={`col-span-12 lg:col-span-8 bg-white rounded-3xl border border-gray-100 shadow-sm transition-all ${selectedBanner ? "hidden lg:block" : "block"}`}>
          <div className="p-4 border-b border-gray-50 bg-gray-50/50 flex justify-between items-center">
            <h3 className="text-sm font-bold text-gray-700 uppercase tracking-wide">Carousel Beranda</h3>
            <span className="text-xs font-medium text-gray-400">{banners.length} Slides</span>
          </div>
          <div className="divide-y divide-gray-50">
            {banners.map((banner, index) => (
              <div
                key={banner.id}
                onClick={() => setSelectedBanner(banner)}
                className={`p-4 flex items-center gap-4 cursor-pointer transition-colors ${
                  selectedBanner?.id === banner.id ? "bg-purple-50/50" : "hover:bg-gray-50"
                }`}>
                <div className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center font-bold text-gray-400 text-xs shadow-inner">
                  {index + 1}
                </div>
                <div className="w-24 h-12 rounded-lg bg-gray-200 overflow-hidden shrink-0 border border-gray-200">
                  <img src={banner.image} alt="" className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <p
                    className={`text-sm font-bold truncate ${
                      selectedBanner?.id === banner.id ? "text-purple-700" : "text-gray-900"
                    }`}>
                    {banner.title}
                  </p>
                  <p className="text-xs text-gray-500 truncate">{banner.subtitle}</p>
                </div>
                <div
                  className={`px-2 py-1 rounded text-[10px] font-bold border ${
                    banner.status === "Active"
                      ? "bg-purple-50 text-purple-600 border-purple-100"
                      : "bg-gray-100 text-gray-500 border-gray-200"
                  }`}>
                  {banner.status}
                </div>
                <div className="relative">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setOpenMenuId(openMenuId === banner.id ? null : banner.id);
                    }}
                    className="p-2 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100">
                    <MoreHorizontal size={18} />
                  </button>
                  {openMenuId === banner.id && (
                    <div
                      className={`absolute right-0 w-32 bg-white rounded-xl shadow-xl border border-gray-100 z-50 overflow-hidden text-left ${
                        index >= banners.length - 2 ? "bottom-full mb-1" : "top-full mt-1"
                      }`}>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleStatus(banner);
                        }}
                        className="w-full px-4 py-2.5 text-xs font-semibold text-gray-700 hover:bg-gray-50 text-left flex items-center gap-2 border-b border-gray-50">
                        {banner.status === "Active" ? <EyeOff size={14} /> : <Eye size={14} />}
                        {banner.status === "Active" ? "Nonaktifkan" : "Aktifkan"}
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setEditingBanner({ ...banner });
                          setOpenMenuId(null);
                        }}
                        className="w-full px-4 py-2.5 text-xs font-semibold text-gray-700 hover:bg-gray-50 text-left flex items-center gap-2 border-b border-gray-50">
                        <Edit size={14} /> Edit
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDelete(banner.id);
                        }}
                        className="w-full px-4 py-2.5 text-xs font-semibold text-red-600 hover:bg-red-50 text-left flex items-center gap-2">
                        <Trash2 size={14} /> Hapus
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Preview Panel (Mobile Overlay) */}
        {selectedBanner && (
          <div className="fixed inset-0 z-40 lg:static lg:z-auto lg:col-span-4 flex flex-col items-end sm:items-center lg:items-stretch justify-end sm:justify-center lg:justify-start bg-black/50 lg:bg-transparent">
            <div className="bg-white w-full sm:w-[90%] lg:w-full rounded-t-3xl lg:rounded-3xl border border-gray-100 shadow-xl p-6 lg:sticky lg:top-28 animate-slide-up lg:animate-none">
              {/* Mobile Close Handle */}
              <div
                className="flex lg:hidden justify-center mb-4 cursor-pointer"
                onClick={() => setSelectedBanner(null)}>
                <div className="w-12 h-1.5 bg-gray-300 rounded-full" />
              </div>

              <div className="flex justify-between items-center mb-4">
                <h3 className="text-sm font-bold text-gray-900 flex items-center gap-2">
                  <ImageIcon size={16} className="text-purple-600" /> Pratinjau
                </h3>
                <button
                  onClick={() => setSelectedBanner(null)}
                  className="lg:hidden p-1 bg-gray-100 rounded-full">
                  <XCircle size={20} className="text-gray-500" />
                </button>
              </div>

              {/* Card Preview */}
              <div className="rounded-2xl overflow-hidden border border-gray-200 shadow-sm mb-6 group relative">
                <img src={selectedBanner.image} alt="" className="w-full h-40 object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-4">
                  <h4 className="text-white font-bold text-lg leading-tight">{selectedBanner.title}</h4>
                  <p className="text-white/80 text-xs mt-1">{selectedBanner.subtitle}</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100 space-y-3">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-500">Link Pengalihan</span>
                    <a
                      href="#"
                      className="font-bold text-blue-600 flex items-center gap-1 hover:underline truncate max-w-[150px]">
                      {selectedBanner.link} <ExternalLink size={12} />
                    </a>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-500">Status</span>
                    <span
                      className={`font-bold ${
                        selectedBanner.status === "Active" ? "text-purple-600" : "text-gray-500"
                      }`}>
                      {selectedBanner.status}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <button className="py-2.5 rounded-xl border border-gray-200 font-bold text-xs text-gray-600 hover:bg-gray-50 flex items-center justify-center gap-2">
                    <MoveUp size={14} /> Geser Naik
                  </button>
                  <button className="py-2.5 rounded-xl border border-gray-200 font-bold text-xs text-gray-600 hover:bg-gray-50 flex items-center justify-center gap-2">
                    <MoveDown size={14} /> Geser Turun
                  </button>
                </div>

                <button
                  onClick={() => setEditingBanner(selectedBanner)}
                  className="w-full py-3 bg-gray-900 text-white rounded-xl font-bold text-sm shadow-md hover:bg-black transition-all flex justify-center items-center gap-2">
                  <Edit size={16} /> Edit Banner
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Empty State Desktop */}
        <div
          className={`hidden lg:block col-span-4 transition-all ${selectedBanner ? "hidden" : "block"}`}>
          <div className="bg-white p-8 rounded-3xl border border-gray-100 text-center sticky top-28 h-64 flex flex-col items-center justify-center">
            <ImageIcon className="text-gray-200 mb-4" size={48} />
            <p className="text-gray-400 font-medium">Pilih banner untuk melihat pratinjau</p>
          </div>
        </div>
      </div>
    </div>
  );
};
export default CMSPage;
