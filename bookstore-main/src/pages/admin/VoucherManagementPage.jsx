import { useState, useEffect } from "react";
import { dummyVouchers, formatCurrency } from "../../services/dataService";
import {
  Search,
  MoreHorizontal,
  Ticket,
  Calendar,
  Percent,
  DollarSign,
  Tag,
  Copy,
  Trash2,
  Edit,
  Plus,
} from "lucide-react";
import { useToast } from "../../context/ToastContext";
import VoucherFormModal from "../../components/admin/VoucherFormModal";
import ConfirmationModal from "../../components/ui/ConfirmationModal";

const VoucherManagementPage = () => {
  const [vouchers, setVouchers] = useState([]);
  const [filteredVouchers, setFilteredVouchers] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedVoucher, setSelectedVoucher] = useState(null);
  const [openMenuId, setOpenMenuId] = useState(null);

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingVoucher, setEditingVoucher] = useState(null);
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
    // Load Vouchers
    setVouchers(dummyVouchers);
    setFilteredVouchers(dummyVouchers);

    // Auto select first only on desktop
    if (dummyVouchers.length > 0 && window.innerWidth >= 1024) {
      setSelectedVoucher(dummyVouchers[0]);
    }
  }, []);

  useEffect(() => {
    if (searchTerm) {
      const lowerTerm = searchTerm.toLowerCase();
      const result = vouchers.filter(
        (v) =>
          v.code.toLowerCase().includes(lowerTerm) || v.description.toLowerCase().includes(lowerTerm),
      );
      setFilteredVouchers(result);
    } else {
      setFilteredVouchers(vouchers);
    }
  }, [searchTerm, vouchers]);

  const executeDelete = (id) => {
    const updated = vouchers.filter((v) => v.id !== id);
    setVouchers(updated);
    setFilteredVouchers(updated);
    if (selectedVoucher?.id === id) setSelectedVoucher(null);
    toast.success("Voucher berhasil dihapus");
  };

  const handleDelete = (id) => {
    setOpenMenuId(null);
    setConfirmModal({
      isOpen: true,
      title: "Hapus Voucher",
      message: "Apakah Anda yakin ingin menghapus voucher ini?",
      confirmText: "Hapus",
      cancelText: "Batal",
      onConfirm: () => executeDelete(id),
    });
  };

  const handleCreate = () => {
    setEditingVoucher(null);
    setIsModalOpen(true);
  };

  const handleEdit = (voucher) => {
    setEditingVoucher(voucher);
    setIsModalOpen(true);
    setOpenMenuId(null);
  };

  const handleSave = (formData) => {
    if (editingVoucher) {
      // Update Existing
      const updatedList = vouchers.map((v) => (v.id === editingVoucher.id ? { ...v, ...formData } : v));
      setVouchers(updatedList);
      setFilteredVouchers(updatedList);
      if (selectedVoucher?.id === editingVoucher.id) {
        setSelectedVoucher({ ...selectedVoucher, ...formData });
      }
      toast.success("Voucher berhasil diperbarui");
    } else {
      // Create New
      const newVoucher = {
        ...formData,
        id: Date.now(),
        usedCount: 0,
      };
      const updatedList = [newVoucher, ...vouchers];
      setVouchers(updatedList);
      setFilteredVouchers(updatedList);
      toast.success("Voucher berhasil dibuat");
    }
    setIsModalOpen(false);
  };

  const copyCode = (code) => {
    navigator.clipboard.writeText(code);
    toast.success(`Menyalin ${code} ke papan klip`);
  };

  return (
    <div className="font-sans relative">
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
            placeholder="Cari Kode Voucher..."
            className="bg-transparent border-none outline-none w-full text-sm font-medium text-gray-700 placeholder:text-gray-400"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <button
          onClick={handleCreate}
          className="bg-gray-900 text-white px-6 py-3 rounded-2xl font-bold text-sm shadow-lg hover:bg-black transition-all flex items-center gap-2">
          <Plus size={18} /> Buat Voucher
        </button>
      </div>

      <div className="grid grid-cols-12 gap-6 items-start relative">
        {/* List */}
        <div
          className={`col-span-12 lg:col-span-8 bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden transition-all ${selectedVoucher ? "hidden lg:block" : "block"}`}>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[600px]">
              <thead className="bg-gray-50/50 border-b border-gray-100">
                <tr>
                  <th className="p-4 text-xs font-bold text-gray-400 uppercase tracking-wider">
                    Kode Voucher
                  </th>
                  <th className="p-4 text-xs font-bold text-gray-400 uppercase tracking-wider">
                    Diskon
                  </th>
                  <th className="p-4 text-xs font-bold text-gray-400 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="p-4 text-xs font-bold text-gray-400 uppercase tracking-wider text-right">
                    Penggunaan
                  </th>
                  <th className="p-4 w-10"></th>
                </tr>
              </thead>
              <tbody>
                {filteredVouchers.map((voucher, index) => (
                  <tr
                    key={voucher.id}
                    onClick={() => setSelectedVoucher(voucher)}
                    className={`group border-b border-gray-50 last:border-none cursor-pointer transition-colors ${
                      selectedVoucher?.id === voucher.id ? "bg-purple-50/50" : "hover:bg-gray-50"
                    }`}>
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                            voucher.status === "Active"
                              ? "bg-purple-100 text-purple-600"
                              : "bg-gray-100 text-gray-500"
                          }`}>
                          <Ticket size={20} />
                        </div>
                        <div>
                          <p
                            className={`text-sm font-bold ${
                              selectedVoucher?.id === voucher.id ? "text-purple-700" : "text-gray-900"
                            }`}>
                            {voucher.code}
                          </p>
                          <p className="text-xs text-gray-500">{voucher.description}</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-4">
                      <span className="font-bold text-gray-900">
                        {voucher.type === "Percentage"
                          ? `${voucher.discount}%`
                          : formatCurrency(voucher.discount * 1000)}
                      </span>
                    </td>
                    <td className="p-4">
                      <span
                        className={`px-2 py-1 rounded text-[10px] font-bold border ${
                          voucher.status === "Active"
                            ? "bg-purple-50 text-purple-600 border-purple-100"
                            : "bg-gray-100 text-gray-500 border-gray-200"
                        }`}>
                        {voucher.status}
                      </span>
                    </td>
                    <td className="p-4 text-right">
                      <span className="text-xs font-bold text-gray-600">
                        {voucher.usedCount} / {voucher.usageLimit}
                      </span>
                      <div className="w-full bg-gray-100 rounded-full h-1.5 mt-1 overflow-hidden">
                        <div
                          className="bg-purple-500 h-1.5 rounded-full"
                          style={{ width: `${(voucher.usedCount / voucher.usageLimit) * 100}%` }}></div>
                      </div>
                    </td>
                    {/* Actions Menu */}
                    <td className="p-4 text-right align-middle w-10">
                      <div className="relative">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setOpenMenuId(openMenuId === voucher.id ? null : voucher.id);
                          }}
                          className="p-2 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100 transition-colors">
                          <MoreHorizontal size={18} />
                        </button>

                        {/* Dropdown Menu */}
                        {openMenuId === voucher.id && (
                          <div
                            className={`absolute right-0 w-32 bg-white rounded-xl shadow-xl border border-gray-100 z-50 overflow-hidden text-left ${
                              index >= filteredVouchers.length - 2 ? "bottom-full mb-1" : "top-full mt-1"
                            }`}>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                copyCode(voucher.code);
                              }}
                              className="w-full px-4 py-2.5 text-xs font-semibold text-gray-700 hover:bg-gray-50 text-left flex items-center gap-2 border-b border-gray-50">
                              <Copy size={14} /> Salin Kode
                            </button>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleEdit(voucher);
                              }}
                              className="w-full px-4 py-2.5 text-xs font-semibold text-gray-700 hover:bg-gray-50 text-left flex items-center gap-2 border-b border-gray-50">
                              <Edit size={14} /> Edit
                            </button>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleDelete(voucher.id);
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
                {filteredVouchers.length === 0 && (
                  <tr>
                    <td colSpan="5" className="py-20 text-center text-gray-400">
                      Tidak ada voucher ditemukan.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Detail Panel */}
        {selectedVoucher && (
          <div className="fixed inset-0 z-40 lg:static lg:z-auto lg:col-span-4 flex flex-col items-end sm:items-center lg:items-stretch justify-end sm:justify-center lg:justify-start bg-black/50 lg:bg-transparent">
            <div className="bg-white w-full sm:w-[90%] lg:w-full rounded-t-3xl lg:rounded-3xl border border-gray-100 shadow-xl p-6 lg:sticky lg:top-28 animate-slide-up lg:animate-none">
              {/* Mobile Close Handle */}
              <div
                className="flex lg:hidden justify-center mb-4 cursor-pointer"
                onClick={() => setSelectedVoucher(null)}>
                <div className="w-12 h-1.5 bg-gray-300 rounded-full" />
              </div>

              <div className="bg-gradient-to-br from-purple-500 to-emerald-700 p-6 rounded-2xl text-white mb-6 relative overflow-hidden">
                <div className="relative z-10">
                  <p className="text-white/80 text-xs font-bold uppercase tracking-widest mb-1">
                    Voucher
                  </p>
                  <h2 className="text-3xl font-bold tracking-tight mb-4">{selectedVoucher.code}</h2>
                  <div className="bg-white/20 backdrop-blur-md p-3 rounded-xl inline-block">
                    <p className="font-bold text-sm">
                      {selectedVoucher.type === "Percentage"
                        ? `${selectedVoucher.discount}% OFF`
                        : `${formatCurrency(selectedVoucher.discount * 1000)} OFF`}
                    </p>
                  </div>
                </div>
                <Ticket className="absolute -bottom-6 -right-6 text-white/10 w-40 h-40 transform rotate-12" />
              </div>

              <div className="space-y-4">
                <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100">
                  <h3 className="text-sm font-bold text-gray-900 mb-3">Detail</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Min. Belanja</span>
                      <span className="font-bold text-gray-900">
                        {formatCurrency(selectedVoucher.minPurchase)}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Maks. Diskon</span>
                      <span className="font-bold text-gray-900">
                        {formatCurrency(selectedVoucher.maxDiscount)}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Tanggal Kadaluarsa</span>
                      <span className="font-bold text-gray-900 flex items-center gap-1">
                        <Calendar size={14} className="text-gray-400" /> {selectedVoucher.expiryDate}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Status</span>
                      <span
                        className={`font-bold ${
                          selectedVoucher.status === "Active" ? "text-green-600" : "text-gray-500"
                        }`}>
                        {selectedVoucher.status}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100">
                  <h3 className="text-sm font-bold text-gray-900 mb-3">Performa</h3>
                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-gray-500 font-bold">Terpakai</span>
                        <span className="text-gray-900 font-bold">
                          {selectedVoucher.usedCount} / {selectedVoucher.usageLimit}
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-green-500 h-2 rounded-full"
                          style={{
                            width: `${(selectedVoucher.usedCount / selectedVoucher.usageLimit) * 100}%`,
                          }}></div>
                      </div>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => handleEdit(selectedVoucher)}
                  className="w-full py-3 bg-gray-900 text-white rounded-xl font-bold text-sm shadow-md hover:bg-black transition-all flex justify-center items-center gap-2">
                  <Edit size={16} /> Edit Voucher
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Empty State Desktop */}
        <div
          className={`hidden lg:block col-span-4 transition-all ${selectedVoucher ? "hidden" : "block"}`}>
          <div className="bg-white p-8 rounded-3xl border border-gray-100 text-center sticky top-28 h-64 flex flex-col items-center justify-center">
            <Ticket className="text-gray-200 mb-4" size={48} />
            <p className="text-gray-400 font-medium">Pilih voucher untuk melihat detail</p>
          </div>
        </div>
      </div>

      {/* Form Modal */}
      <VoucherFormModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleSave}
        initialData={editingVoucher}
      />
    </div>
  );
};
export default VoucherManagementPage;
