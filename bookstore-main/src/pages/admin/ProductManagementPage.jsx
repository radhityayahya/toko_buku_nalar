import { useState, useEffect } from "react";
import { formatCurrency, addBook, updateBook, deleteBook, getBooks } from "../../services/dataService";
import {
  Edit,
  Trash2,
  Plus,
  Search,
  MoreHorizontal,
  Star,
  BookOpen,
  Share2,
  Bookmark,
} from "lucide-react";
import ProductFormModal from "../../components/admin/ProductFormModal";
import ConfirmationModal from "../../components/ui/ConfirmationModal";
import { useToast } from "../../context/ToastContext";

const ProductManagementPage = () => {
  const [items, setItems] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedItem, setSelectedItem] = useState(null);

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [openMenuId, setOpenMenuId] = useState(null);
  const [confirmModal, setConfirmModal] = useState({
    isOpen: false,
    title: "",
    message: "",
    confirmText: "",
    cancelText: "",
    onConfirm: () => { },
  });

  const toast = useToast();

  useEffect(() => {
    loadItems();
  }, []);

  const loadItems = async () => {
    try {
      const data = await getBooks();
      setItems(data);
      // Auto-select first item only on desktop
      if (data.length > 0 && !selectedItem && window.innerWidth >= 1024) {
        setSelectedItem(data[0]);
      }
    } catch (error) {
      console.error("Failed to load items", error);
      toast.error("Gagal memuat data produk");
    }
  };

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
  };

  const filteredItems = items.filter((item) =>
    item.title ? item.title.toLowerCase().includes(searchTerm.toLowerCase()) : true,
  );

  const handleAddNew = () => {
    setEditingItem(null);
    setIsModalOpen(true);
  };

  const handleEdit = (item) => {
    setEditingItem(item);
    setIsModalOpen(true);
    setOpenMenuId(null);
  };

  const executeDelete = (id) => {
    deleteBook(id);
    loadItems();
    toast.success("Produk berhasil dihapus!");
    setOpenMenuId(null);
    if (selectedItem?.id === id) setSelectedItem(null);
  };

  const handleDelete = (id) => {
    setConfirmModal({
      isOpen: true,
      title: "Hapus Produk",
      message: "Apakah Anda yakin ingin menghapus produk ini?",
      confirmText: "Hapus",
      cancelText: "Batal",
      onConfirm: () => executeDelete(id),
    });
  };

  const handleFormSubmit = async (formData) => {
    try {
      if (editingItem) {
        await updateBook(formData);
        toast.success("Produk berhasil diperbarui!");
      } else {
        await addBook(formData);
        toast.success("Produk berhasil ditambahkan!");
      }
      loadItems();
      setIsModalOpen(false);
    } catch (error) {
      toast.error("Gagal menyimpan produk.");
    }
  };

  return (
    <div className="font-sans">
      {/* Search & Header Section */}
      <ConfirmationModal
        isOpen={confirmModal.isOpen}
        onClose={() => setConfirmModal({ ...confirmModal, isOpen: false })}
        onConfirm={confirmModal.onConfirm}
        title={confirmModal.title}
        message={confirmModal.message}
        confirmText={confirmModal.confirmText}
        cancelText={confirmModal.cancelText}
      />
      <div className="bg-white p-4 rounded-3xl shadow-sm border border-gray-100 mb-6 flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="flex-1 w-full md:w-auto flex items-center gap-4 bg-gray-50 px-4 py-3 rounded-2xl border border-transparent focus-within:bg-white focus-within:border-gray-200 transition-all">
          <Search className="text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Cari produk..."
            className="bg-transparent border-none outline-none w-full text-sm font-medium text-gray-700 placeholder:text-gray-400"
            value={searchTerm}
            onChange={handleSearch}
          />
        </div>

        <div className="flex items-center gap-3 w-full md:w-auto">
          {/* Removed Tabs as requested */}

          <button
            onClick={handleAddNew}
            className="bg-purple-600 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-purple-700 transition-colors shadow-lg shadow-purple-600/20">
            <Plus size={18} /> Tambah Produk
          </button>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-6 items-start relative">
        {/* Left Side: Product List (Table) */}
        <div
          className={`col-span-12 lg:col-span-8 bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden transition-all ${selectedItem ? "hidden lg:block" : "block"}`}>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[600px]">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-100">
                  <th className="p-4 text-xs font-bold text-gray-500 uppercase tracking-wider">
                    Nama Produk
                  </th>
                  <th className="p-4 text-xs font-bold text-gray-500 uppercase tracking-wider text-right">
                    Harga
                  </th>
                  <th className="p-4 text-xs font-bold text-gray-500 uppercase tracking-wider text-right">
                    Aksi
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredItems.map((item, index) => (
                  <tr
                    key={item.id}
                    onClick={() => setSelectedItem(item)}
                    className={`group border-b border-gray-50 last:border-none cursor-pointer transition-colors
                                ${selectedItem?.id === item.id ? "bg-purple-50/50" : "hover:bg-gray-50"}
                            `}>
                    <td className="p-4">
                      <div className="flex items-center gap-4">
                        {/* Image */}
                        <div className="w-14 h-20 rounded-lg overflow-hidden bg-gray-100 border border-gray-100 shrink-0 shadow-sm">
                          <img
                            src={item.image}
                            alt={item.title}
                            className="w-full h-full object-cover"
                          />
                        </div>

                        {/* Product Info */}
                        <div className="min-w-0">
                          <h3
                            className={`text-sm font-bold truncate mb-1 ${selectedItem?.id === item.id ? "text-purple-700" : "text-gray-900"
                              }`}>
                            {item.title}
                          </h3>
                          <p className="text-xs text-gray-500 mb-2">{item.author || item.brand}</p>

                          <div className="flex items-center gap-2">
                            <span
                              className={`text-[10px] font-bold px-2 py-0.5 rounded border ${item.stock < 20
                                ? "bg-red-50 text-red-600 border-red-100"
                                : "bg-purple-50 text-purple-600 border-purple-100"
                                }`}>
                              Stok: {item.stock || 0}
                            </span>
                            <span className="text-[10px] text-gray-500 bg-gray-50 px-2 py-0.5 rounded border border-gray-100">
                              {item.category}
                            </span>
                          </div>
                        </div>
                      </div>
                    </td>

                    {/* Price */}
                    <td className="p-4 text-right align-middle">
                      <div className="text-sm font-bold text-gray-900">{formatCurrency(item.price)}</div>
                      {item.originalPrice > item.price && (
                        <div className="text-xs text-gray-400 line-through">
                          {formatCurrency(item.originalPrice)}
                        </div>
                      )}
                    </td>

                    {/* Actions Menu */}
                    <td className="p-4 text-right align-middle w-10">
                      <div className="relative">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setOpenMenuId(openMenuId === item.id ? null : item.id);
                          }}
                          className="p-2 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100 transition-colors">
                          <MoreHorizontal size={18} />
                        </button>

                        {/* Dropdown Menu */}
                        {openMenuId === item.id && (
                          <div
                            className={`absolute right-0 w-32 bg-white rounded-xl shadow-xl border border-gray-100 z-50 overflow-hidden text-left ${index >= filteredItems.length - 2 ? "bottom-full mb-1" : "top-full mt-1"
                              }`}>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleEdit(item);
                              }}
                              className="w-full px-4 py-2.5 text-xs font-semibold text-gray-700 hover:bg-gray-50 text-left flex items-center gap-2 border-b border-gray-50">
                              <Edit size={14} /> Edit
                            </button>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleDelete(item.id);
                              }}
                              className="w-full px-4 py-2.5 text-xs font-semibold text-red-600 hover:bg-red-50 text-left flex items-center gap-2">
                              <Trash2 size={14} /> Hapus
                            </button>
                          </div>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}

                {filteredItems.length === 0 && (
                  <tr>
                    <td colSpan="3" className="py-20 text-center text-gray-400">
                      <p>Tidak ada produk ditemukan.</p>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Side: Detail Panel */}
        {selectedItem && (
          <div className="fixed inset-0 z-40 lg:static lg:z-auto lg:col-span-4 flex flex-col items-end sm:items-center lg:items-stretch justify-end sm:justify-center lg:justify-start bg-black/50 lg:bg-transparent">
            <div className="bg-white w-full sm:w-[90%] lg:w-full rounded-t-3xl lg:rounded-3xl border border-gray-100 shadow-xl p-6 lg:sticky lg:top-28 animate-slide-up lg:animate-none overflow-y-auto max-h-[90vh] lg:max-h-none">
              {/* Mobile Close Handle */}
              <div
                className="flex lg:hidden justify-center mb-4 cursor-pointer"
                onClick={() => setSelectedItem(null)}>
                <div className="w-12 h-1.5 bg-gray-300 rounded-full" />
              </div>

              <div className="flex flex-col items-center text-center">
                <div className="w-32 h-48 rounded-lg overflow-hidden shadow-lg border-4 border-white mb-6 transform rotate-0 hover:rotate-3 transition-transform duration-300">
                  <img
                    src={selectedItem.image}
                    alt={selectedItem.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                <h2 className="text-lg font-bold text-gray-900 leading-tight mb-1 px-4">
                  {selectedItem.title}
                </h2>
                <p className="text-sm text-gray-500 mb-6">{selectedItem.author || selectedItem.brand}</p>

                <div className="flex items-center gap-2 mb-8">
                  <div className="flex -space-x-2 overflow-hidden">
                    {[1, 2, 3].map((i) => (
                      <img
                        key={i}
                        className="inline-block h-6 w-6 rounded-full ring-2 ring-white"
                        src={`https://ui-avatars.com/api/?background=random&name=${i}`}
                        alt=""
                      />
                    ))}
                  </div>
                  <span className="text-xs text-gray-500 font-medium">+15 Likes</span>
                </div>

                <div className="grid grid-cols-2 gap-4 w-full mb-8">
                  <div className="p-3 bg-gray-50 rounded-2xl border border-gray-100">
                    <p className="text-[10px] text-gray-400 uppercase font-bold tracking-wider mb-1">
                      Harga
                    </p>
                    <p className="text-base font-bold text-gray-900">
                      {formatCurrency(selectedItem.price)}
                    </p>
                  </div>
                  <div className="p-3 bg-gray-50 rounded-2xl border border-gray-100">
                    <p className="text-[10px] text-gray-400 uppercase font-bold tracking-wider mb-1">
                      Stok
                    </p>
                    <p
                      className={`text-base font-bold ${selectedItem.stock < 20 ? "text-red-500" : "text-purple-600"
                        }`}>
                      {selectedItem.stock || 0}
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <h4 className="text-sm font-bold text-gray-900 mb-2">Deskripsi</h4>
                  <p className="text-sm text-gray-500 leading-relaxed max-h-40 overflow-y-auto custom-scrollbar">
                    {selectedItem.description || "Tidak ada deskripsi tersedia untuk produk ini."}
                  </p>
                </div>

                <div className="flex gap-3 pt-6 mt-2 border-t border-gray-100">
                  <button className="flex-1 py-3 rounded-xl border border-gray-200 text-gray-600 font-bold text-sm hover:bg-gray-50 flex items-center justify-center gap-2">
                    <Share2 size={16} /> Share
                  </button>
                  <button className="flex-1 py-3 rounded-xl border border-gray-200 text-gray-600 font-bold text-sm hover:bg-gray-50 flex items-center justify-center gap-2">
                    <Bookmark size={16} /> Simpan
                  </button>
                </div>

                <button
                  onClick={() => handleEdit(selectedItem)}
                  className="w-full py-3.5 bg-gray-900 text-white rounded-xl font-bold text-sm shadow-lg shadow-gray-900/20 hover:bg-black transition-all flex items-center justify-center gap-2">
                  <Edit size={16} /> Edit Produk
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Empty State Desktop */}
        <div
          className={`hidden lg:block col-span-4 transition-all ${selectedItem ? "hidden" : "block"}`}>
          <div className="bg-white p-8 rounded-3xl border border-gray-100 text-center sticky top-28 h-64 flex flex-col items-center justify-center">
            <BookOpen className="text-gray-200 mb-4" size={48} />
            <p className="text-gray-400 font-medium">Pilih produk untuk melihat detail</p>
          </div>
        </div>
      </div>

      <ProductFormModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleFormSubmit}
        initialData={editingItem}
      />
    </div>
  );
};

export default ProductManagementPage;
