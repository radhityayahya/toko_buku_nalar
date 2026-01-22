import { useState, useEffect } from "react";
import { dummyUsers, formatCurrency, dummyTransactions } from "../../services/dataService";
import {
  Search,
  MoreHorizontal,
  Mail,
  Phone,
  MapPin,
  Shield,
  Trash2,
  Edit,
  UserCheck,
  UserX,
  CreditCard,
  ShoppingBag,
  X,
} from "lucide-react";
import { useToast } from "../../context/ToastContext";
import UserFormModal from "../../components/admin/UserFormModal";
import ConfirmationModal from "../../components/ui/ConfirmationModal";

const UserManagementPage = () => {
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedUser, setSelectedUser] = useState(null);
  const [openMenuId, setOpenMenuId] = useState(null);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [userOrders, setUserOrders] = useState([]);

  // Edit State
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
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
    // Load Users
    setUsers(dummyUsers);
    setFilteredUsers(dummyUsers);

    // Auto Select first only on desktop
    if (dummyUsers.length > 0 && window.innerWidth >= 1024) {
      setSelectedUser(dummyUsers[0]);
    }
  }, []);

  useEffect(() => {
    if (searchTerm) {
      const lowerTerm = searchTerm.toLowerCase();
      const result = users.filter(
        (user) =>
          user.name.toLowerCase().includes(lowerTerm) || user.email.toLowerCase().includes(lowerTerm),
      );
      setFilteredUsers(result);
    } else {
      setFilteredUsers(users);
    }
  }, [searchTerm, users]);

  const executeDelete = (id) => {
    const updated = users.filter((u) => u.id !== id);
    setUsers(updated);
    setFilteredUsers(updated);
    if (selectedUser?.id === id) setSelectedUser(null);
    toast.success("Pengguna berhasil dihapus");
  };

  const handleDelete = (id) => {
    setOpenMenuId(null);
    setConfirmModal({
      isOpen: true,
      title: "Hapus Pengguna",
      message: "Apakah Anda yakin ingin menghapus pengguna ini?",
      confirmText: "Hapus",
      cancelText: "Batal",
      onConfirm: () => executeDelete(id),
    });
  };

  const handleEdit = (user) => {
    setEditingUser(user);
    setIsEditModalOpen(true);
    setOpenMenuId(null);
  };

  const handleSaveUser = (updatedData) => {
    const updatedList = users.map((u) => (u.id === updatedData.id ? { ...u, ...updatedData } : u));
    setUsers(updatedList);
    setFilteredUsers(updatedList); // Simpler than re-filtering

    if (selectedUser?.id === updatedData.id) {
      setSelectedUser({ ...selectedUser, ...updatedData });
    }

    setIsEditModalOpen(false);
    setIsEditModalOpen(false);
    toast.success("Pengguna berhasil diperbarui!");
  };

  const handleOpenHistory = () => {
    // Find orders for this user
    const orders = dummyTransactions.filter((t) => t.user.email === selectedUser.email);
    setUserOrders(orders);
    setIsHistoryOpen(true);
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
      {/* Header & Search */}
      <div className="bg-white p-4 rounded-3xl shadow-sm border border-gray-100 mb-6 flex flex-col md:flex-row gap-4 justify-between items-center">
        <div className="flex-1 w-full md:w-auto flex items-center gap-4 bg-gray-50 px-4 py-3 rounded-2xl border border-transparent focus-within:bg-white focus-within:border-gray-200 transition-all">
          <Search className="text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Cari Nama Pelanggan atau Email..."
            className="bg-transparent border-none outline-none w-full text-sm font-medium text-gray-700 placeholder:text-gray-400"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="grid grid-cols-12 gap-6 items-start">
        {/* User List Table */}
        <div className="col-span-12 lg:col-span-8 bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[600px]">
              <thead className="bg-gray-50/50 border-b border-gray-100">
                <tr>
                  <th className="p-4 text-xs font-bold text-gray-400 uppercase tracking-wider">
                    Profil Pengguna
                  </th>
                  <th className="p-4 text-xs font-bold text-gray-400 uppercase tracking-wider">
                    Peran & Status
                  </th>
                  <th className="p-4 text-xs font-bold text-gray-400 uppercase tracking-wider text-right">
                    Total Belanja
                  </th>
                  <th className="p-4 w-10"></th>
                </tr>
              </thead>
              <tbody>
                {filteredUsers.map((user, index) => (
                  <tr
                    key={user.id}
                    onClick={() => setSelectedUser(user)}
                    className={`group border-b border-gray-50 last:border-none cursor-pointer transition-colors ${
                      selectedUser?.id === user.id ? "bg-purple-50/50" : "hover:bg-gray-50"
                    }`}>
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={user.avatar}
                          alt={user.name}
                          className="w-10 h-10 rounded-full bg-gray-200 border border-gray-100"
                        />
                        <div>
                          <p
                            className={`text-sm font-bold ${
                              selectedUser?.id === user.id ? "text-purple-700" : "text-gray-900"
                            }`}>
                            {user.name}
                          </p>
                          <p className="text-xs text-gray-500">{user.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="flex flex-col gap-1 items-start">
                        <span className="px-2 py-0.5 rounded text-[10px] bg-gray-100 text-gray-600 font-bold border border-gray-200">
                          {user.role}
                        </span>
                        <span
                          className={`flex items-center gap-1 text-[10px] font-bold ${
                            user.status === "Active" ? "text-purple-600" : "text-gray-400"
                          }`}>
                          <span
                            className={`w-1.5 h-1.5 rounded-full ${
                              user.status === "Active" ? "bg-purple-500" : "bg-gray-400"
                            }`}></span>
                          {user.status}
                        </span>
                      </div>
                    </td>
                    <td className="p-4 text-right">
                      <span className="text-sm font-bold text-gray-900">
                        {formatCurrency(user.spent)}
                      </span>
                    </td>
                    {/* Actions Menu */}
                    <td className="p-4 text-right align-middle w-10">
                      <div className="relative">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setOpenMenuId(openMenuId === user.id ? null : user.id);
                          }}
                          className="p-2 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100 transition-colors">
                          <MoreHorizontal size={18} />
                        </button>

                        {/* Dropdown Menu */}
                        {openMenuId === user.id && (
                          <div
                            className={`absolute right-0 w-32 bg-white rounded-xl shadow-xl border border-gray-100 z-50 overflow-hidden text-left ${
                              index >= filteredUsers.length - 2 ? "bottom-full mb-1" : "top-full mt-1"
                            }`}>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleEdit(user);
                              }}
                              className="w-full px-4 py-2.5 text-xs font-semibold text-gray-700 hover:bg-gray-50 text-left flex items-center gap-2 border-b border-gray-50">
                              <Edit size={14} /> Edit
                            </button>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleDelete(user.id);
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
                {filteredUsers.length === 0 && (
                  <tr>
                    <td colSpan="4" className="py-20 text-center text-gray-400">
                      Tidak ada pengguna ditemukan.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* User Detail Panel */}
        <div
          className={`col-span-12 lg:col-span-4 transition-all ${
            !selectedUser ? "hidden lg:block opacity-50" : ""
          }`}>
          {selectedUser ? (
            <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm sticky top-28">
              <div className="flex flex-col items-center text-center mb-6">
                <div className="w-24 h-24 rounded-full p-1 bg-white border-2 border-purple-100 mb-3 relative">
                  <img
                    src={selectedUser.avatar}
                    className="w-full h-full rounded-full object-cover"
                    alt=""
                  />
                  <div
                    className={`absolute bottom-1 right-1 w-6 h-6 rounded-full border-2 border-white flex items-center justify-center ${
                      selectedUser.status === "Active" ? "bg-purple-500" : "bg-gray-400"
                    }`}>
                    {selectedUser.status === "Active" ? (
                      <UserCheck size={12} className="text-white" />
                    ) : (
                      <UserX size={12} className="text-white" />
                    )}
                  </div>
                </div>
                <h2 className="text-lg font-bold text-gray-900">{selectedUser.name}</h2>
                <p className="text-sm text-gray-500">
                  {selectedUser.role} · Bergabung {selectedUser.joinDate}
                </p>
                <button
                  onClick={() => handleEdit(selectedUser)}
                  className="mt-2 text-xs font-bold text-gray-400 hover:text-gray-600 flex items-center gap-1 border border-gray-200 px-3 py-1 rounded-full">
                  <Edit size={10} /> Edit Profil
                </button>
              </div>

              <div className="space-y-6">
                {/* Shopping Stats */}
                <div className="grid grid-cols-3 gap-2">
                  <div className="bg-gray-50 p-2 rounded-xl text-center border border-gray-100">
                    <p className="text-[10px] text-gray-400 font-bold uppercase mb-1">Pesanan</p>
                    <p className="font-bold text-gray-900">{selectedUser.totalOrders || 0}</p>
                  </div>
                  <div className="bg-gray-50 p-2 rounded-xl text-center border border-gray-100">
                    <p className="text-[10px] text-gray-400 font-bold uppercase mb-1">Rata-rata</p>
                    <p className="font-bold text-gray-900 text-xs">
                      {formatCurrency(selectedUser.spent / (selectedUser.totalOrders || 1))}
                    </p>
                  </div>
                  <div className="bg-gray-50 p-2 rounded-xl text-center border border-gray-100">
                    <p className="text-[10px] text-gray-400 font-bold uppercase mb-1">Terakhir</p>
                    <p className="font-bold text-gray-900 text-xs">
                      {selectedUser.lastOrderDate || "-"}
                    </p>
                  </div>
                </div>

                <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100 space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center text-gray-400">
                      <Mail size={16} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs text-gray-400 uppercase font-bold">Email</p>
                      <p className="text-sm font-bold text-gray-900 truncate">{selectedUser.email}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center text-gray-400">
                      <Phone size={16} />
                    </div>
                    <div>
                      <p className="text-xs text-gray-400 uppercase font-bold">Telepon</p>
                      <p className="text-sm font-bold text-gray-900">{selectedUser.phone}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center text-gray-400">
                      <MapPin size={16} />
                    </div>
                    <div>
                      <p className="text-xs text-gray-400 uppercase font-bold">Alamat</p>
                      <p className="text-sm font-bold text-gray-900">{selectedUser.address}</p>
                    </div>
                  </div>
                </div>

                <div className="bg-purple-50 p-4 rounded-2xl border border-purple-100 flex justify-between items-center">
                  <div>
                    <p className="text-xs text-purple-600 uppercase font-bold">Total Belanja</p>
                    <p className="text-lg font-bold text-purple-700">
                      {formatCurrency(selectedUser.spent)}
                    </p>
                  </div>
                  <CreditCard className="text-purple-200" size={32} />
                </div>

                <button
                  onClick={handleOpenHistory}
                  className="w-full py-3 bg-gray-900 text-white rounded-xl font-bold text-sm shadow-lg hover:bg-black transition-all flex items-center justify-center gap-2">
                  <ShoppingBag size={16} /> Lihat Riwayat Belanja
                </button>
              </div>
            </div>
          ) : (
            <div className="bg-white p-8 rounded-3xl border border-gray-100 text-center sticky top-28 h-64 flex flex-col items-center justify-center">
              <Shield className="text-gray-200 mb-4" size={48} />
              <p className="text-gray-400 font-medium">Pilih pengguna untuk melihat detail</p>
            </div>
          )}
        </div>
      </div>

      {/* Edit User Modal */}
      <UserFormModal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        onSubmit={handleSaveUser}
        initialData={editingUser}
      />

      {/* History Modal */}
      {isHistoryOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="bg-white rounded-3xl w-full max-w-lg shadow-2xl overflow-hidden animate-fade-in">
            <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50">
              <div>
                <h3 className="font-bold text-lg text-gray-900">Riwayat Belanja</h3>
                <p className="text-xs text-gray-500">Transaksi untuk {selectedUser?.name}</p>
              </div>
              <button
                onClick={() => setIsHistoryOpen(false)}
                className="p-2 bg-white rounded-full text-gray-400 hover:text-gray-600 border border-gray-200">
                <X size={20} />
              </button>
            </div>
            <div className="p-6 max-h-[60vh] overflow-y-auto">
              {userOrders.length > 0 ? (
                <div className="space-y-4">
                  {userOrders.map((order) => (
                    <div
                      key={order.id}
                      className="border border-gray-100 rounded-2xl p-4 hover:bg-gray-50 transition-colors">
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <p className="font-bold text-gray-900 text-sm">Order #{order.id}</p>
                          <p className="text-xs text-gray-500">{order.date}</p>
                        </div>
                        <span
                          className={`px-2 py-1 rounded text-[10px] font-bold border ${
                            order.status === "Paid"
                              ? "bg-blue-50 text-blue-600 border-blue-100"
                              : order.status === "Shipped"
                                ? "bg-purple-50 text-purple-600 border-purple-100"
                                : "bg-gray-100 text-gray-600 border-gray-200"
                          }`}>
                          {order.status}
                        </span>
                      </div>
                      <div className="space-y-2">
                        {order.items.map((item, i) => (
                          <div key={i} className="flex justify-between text-xs">
                            <span className="text-gray-600">
                              {item.qty}x {item.title}
                            </span>
                            <span className="font-medium">{formatCurrency(item.price)}</span>
                          </div>
                        ))}
                      </div>
                      <div className="mt-3 pt-3 border-t border-gray-100 flex justify-between items-center">
                        <span className="text-xs font-bold text-gray-400">Total</span>
                        <span className="font-bold text-gray-900">{formatCurrency(order.total)}</span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-10">
                  <ShoppingBag className="mx-auto text-gray-200 mb-3" size={40} />
                  <p className="text-gray-400 font-medium">Tidak ada riwayat belanja ditemukan.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserManagementPage;
