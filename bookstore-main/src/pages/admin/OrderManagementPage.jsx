import { useState, useEffect } from "react";
import { getAllOrders, formatCurrency } from "../../services/dataService";
import {
  Search,
  Filter,
  Eye,
  Truck,
  CheckCircle,
  XCircle,
  Clock,
  MoreVertical,
  ChevronDown,
  Package,
  MapPin,
  Calendar,
} from "lucide-react";
import ConfirmationModal from "../../components/ui/ConfirmationModal";

const OrderManagementPage = () => {
  const [orders, setOrders] = useState([]);
  const [filteredOrders, setFilteredOrders] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [confirmModal, setConfirmModal] = useState({
    isOpen: false,
    title: "",
    message: "",
    confirmText: "",
    cancelText: "",
    onConfirm: () => { },
  });

  useEffect(() => {
    const fetchOrders = async () => {
      const data = await getAllOrders();
      // Sort by Date Descending
      const sortedData = [...data].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)); // API returns createdAt

      setOrders(sortedData);
      setFilteredOrders(sortedData);

      // Auto-select first item only on desktop
      if (sortedData.length > 0 && window.innerWidth >= 1024) {
        setSelectedOrder(sortedData[0]);
      }
    };
    fetchOrders();
  }, []);

  useEffect(() => {
    let result = orders;

    // Filter by Status
    if (statusFilter !== "All") {
      if (statusFilter === "Sedang Dikirim") {
        result = result.filter((order) => order.status === "Shipped");
      } else if (statusFilter === "Selesai") {
        result = result.filter((order) => order.status === "Delivered");
      } else {
        result = result.filter((order) => order.status === statusFilter);
      }
    }

    // Filter by Search (Order ID or Customer Name)
    if (searchTerm) {
      const lowerTerm = searchTerm.toLowerCase();
      result = result.filter(
        (order) =>
          order.id.toLowerCase().includes(lowerTerm) ||
          order.user.name.toLowerCase().includes(lowerTerm),
      );
    }

    setFilteredOrders(result);
  }, [searchTerm, statusFilter, orders]);

  const executeStatusChange = (orderId, newStatus) => {
    const updatedOrders = orders.map((order) =>
      order.id === orderId ? { ...order, status: newStatus } : order,
    );
    setOrders(updatedOrders);
    if (selectedOrder && selectedOrder.id === orderId) {
      setSelectedOrder({ ...selectedOrder, status: newStatus });
    }
  };

  const handleStatusChange = (orderId, newStatus) => {
    let title = "Konfirmasi Perubahan";
    let message = "Apakah Anda yakin ingin mengubah status pesanan ini?";
    let confirmText = "Ya, Ubah";

    switch (newStatus) {
      case "Shipped":
        title = "Konfirmasi Pengiriman";
        message = `Apakah Anda yakin ingin memperbarui status pesanan #${orderId} menjadi SEDANG DIKIRIM?`;
        confirmText = "Ya, Update Status";
        break;
      case "Delivered":
        title = "Konfirmasi Selesai";
        message = `Apakah Anda yakin ingin menandai pesanan #${orderId} sebagai SELESAI (Diterima User)?`;
        confirmText = "Ya, Pesanan Selesai";
        break;
      case "Paid":
        title = "Konfirmasi Pembayaran";
        message = `Apakah Anda yakin ingin menandai pesanan #${orderId} sebagai SUDAH DIBAYAR?`;
        confirmText = "Ya, Tandai Lunas";
        break;
      case "Cancelled":
        title = "Batalkan Pesanan";
        message = `Apakah Anda yakin ingin MEMBATALKAN pesanan #${orderId}? Tindakan ini tidak dapat dibatalkan.`;
        confirmText = "Ya, Batalkan";
        break;
      default:
        break;
    }

    setConfirmModal({
      isOpen: true,
      title,
      message,
      confirmText,
      cancelText: "Batal",
      onConfirm: () => executeStatusChange(orderId, newStatus),
    });
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "Paid":
        return "bg-blue-50 text-blue-600 border-blue-100";
      case "Shipped":
        return "bg-purple-50 text-purple-600 border-purple-100";
      case "Delivered":
        return "bg-green-50 text-green-600 border-green-100";
      case "Pending":
        return "bg-yellow-50 text-yellow-600 border-yellow-100";
      case "Cancelled":
        return "bg-red-50 text-red-600 border-red-100";
      default:
        return "bg-gray-50 text-gray-600 border-gray-100";
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "Paid":
        return <CheckCircle size={14} />;
      case "Shipped":
        return <Truck size={14} />;
      case "Delivered":
        return <CheckCircle size={14} />;
      case "Pending":
        return <Clock size={14} />;
      case "Cancelled":
        return <XCircle size={14} />;
      default:
        return <Clock size={14} />;
    }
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
      {/* Header & Filters */}
      <div className="bg-white p-4 rounded-3xl shadow-sm border border-gray-100 mb-6 flex flex-col md:flex-row gap-4 justify-between items-center">
        <div className="flex-1 w-full md:w-auto flex items-center gap-4 bg-gray-50 px-4 py-3 rounded-2xl border border-transparent focus-within:bg-white focus-within:border-gray-200 transition-all">
          <Search className="text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Cari ID Pesanan atau Pelanggan..."
            className="bg-transparent border-none outline-none w-full text-sm font-medium text-gray-700 placeholder:text-gray-400"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="flex items-center gap-3 w-full md:w-auto overflow-x-auto">
          {["Semua", "Pending", "Lunas", "Sedang Dikirim", "Selesai", "Dibatalkan"].map((status) => (
            <button
              key={status}
              onClick={() => setStatusFilter(status === "Semua" ? "All" : status)}
              className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all border ${(statusFilter === "All" && status === "Semua") || statusFilter === status
                ? "bg-gray-900 text-white border-gray-900"
                : "bg-white text-gray-500 border-gray-100 hover:border-gray-300"
                }`}>
              {status}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-12 gap-6 items-start">
        {/* Orders List / Table */}
        <div className="col-span-12 lg:col-span-8 bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[600px]">
              <thead className="bg-gray-50/50 border-b border-gray-100">
                <tr>
                  <th className="p-4 text-xs font-bold text-gray-400 uppercase tracking-wider">
                    ID Pesanan
                  </th>
                  <th className="p-4 text-xs font-bold text-gray-400 uppercase tracking-wider">
                    Pelanggan
                  </th>
                  <th className="p-4 text-xs font-bold text-gray-400 uppercase tracking-wider">
                    Tanggal
                  </th>
                  <th className="p-4 text-xs font-bold text-gray-400 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="p-4 text-xs font-bold text-gray-400 uppercase tracking-wider">
                    No. Resi
                  </th>
                  <th className="p-4 text-xs font-bold text-gray-400 uppercase tracking-wider text-right">
                    Total
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredOrders.map((order) => (
                  <tr
                    key={order.id}
                    onClick={() => setSelectedOrder(order)}
                    className={`group border-b border-gray-50 last:border-none cursor-pointer transition-colors ${selectedOrder?.id === order.id ? "bg-purple-50/50" : "hover:bg-gray-50"
                      }`}>
                    <td className="p-4 font-bold text-sm text-gray-900">#{order.id}</td>
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={order.user.avatar}
                          alt={order.user.name}
                          className="w-8 h-8 rounded-full bg-gray-200"
                        />
                        <div>
                          <p className="text-sm font-bold text-gray-900">{order.user.name}</p>
                          <p className="text-xs text-gray-500">{order.user.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-4 text-sm text-gray-500">{order.date}</td>
                    <td className="p-4">
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-bold border ${getStatusColor(
                          order.status,
                        )}`}>
                        {getStatusIcon(order.status)}{" "}
                        {order.status === "Shipped"
                          ? "Sedang Dikirim"
                          : order.status === "Delivered"
                            ? "Selesai"
                            : order.status}
                      </span>
                    </td>
                    <td className="p-4 text-sm font-medium text-gray-600">
                      {order.status === "Shipped" || order.status === "Delivered" ? (
                        <span className="font-mono bg-gray-100 px-2 py-1 rounded border border-gray-200 text-xs">
                          JP{order.id.replace(/\D/g, "").padEnd(10, "0")}
                        </span>
                      ) : (
                        <span className="text-gray-300">-</span>
                      )}
                    </td>
                    <td className="p-4 text-right font-bold text-sm text-gray-900">
                      {formatCurrency(order.total)}
                    </td>
                  </tr>
                ))}
                {filteredOrders.length === 0 && (
                  <tr>
                    <td colSpan="5" className="py-20 text-center text-gray-400">
                      Tidak ada pesanan yang ditemukan sesuai filter Anda.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Order Detail Panel */}
        {/* Order Detail Panel / Modal */}
        {selectedOrder && (
          <>
            {/* Mobile Overlay Backdrop */}
            <div
              className="fixed inset-0 bg-black/50 z-40 lg:hidden backdrop-blur-sm"
              onClick={() => setSelectedOrder(null)}
            />

            <div
              className={`fixed inset-x-0 bottom-0 z-50 lg:static lg:z-auto bg-white rounded-t-3xl lg:rounded-3xl border border-gray-100 shadow-[0_-4px_24px_rgba(0,0,0,0.1)] lg:shadow-sm col-span-12 lg:col-span-4 transition-transform duration-300 transform translate-y-0 max-h-[85vh] lg:max-h-none overflow-y-auto lg:overflow-visible
                ${selectedOrder ? "translate-y-0" : "translate-y-full lg:translate-y-0"}
              `}>
              <div className="p-6 space-y-6">
                {/* Mobile Handler/Close */}
                <div className="flex lg:hidden justify-center mb-2">
                  <div className="w-12 h-1.5 bg-gray-300 rounded-full"></div>
                </div>

                <div className="flex justify-between items-start">
                  <div>
                    <h2 className="text-xl font-bold text-gray-900">Pesanan #{selectedOrder.id}</h2>
                    <p className="text-sm text-gray-500">{selectedOrder.date}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span
                      className={`px-3 py-1 rounded-lg text-xs font-bold border ${getStatusColor(
                        selectedOrder.status,
                      )}`}>
                      {selectedOrder.status === "Shipped"
                        ? "Sedang Dikirim"
                        : selectedOrder.status === "Delivered"
                          ? "Selesai"
                          : selectedOrder.status}
                    </span>
                    <button
                      onClick={() => setSelectedOrder(null)}
                      className="p-1 bg-gray-100 rounded-full lg:hidden hover:bg-gray-200">
                      <XCircle size={20} className="text-gray-500" />
                    </button>
                  </div>
                </div>

                {/* Customer Info */}
                <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-2xl border border-gray-100">
                  <img src={selectedOrder.user.avatar} className="w-12 h-12 rounded-full" alt="" />
                  <div>
                    <h4 className="font-bold text-gray-900">{selectedOrder.user.name}</h4>
                    <p className="text-xs text-gray-500">{selectedOrder.user.email}</p>
                  </div>
                </div>

                {/* Items */}
                <div>
                  <h4 className="text-sm font-bold text-gray-900 mb-3 flex items-center gap-2">
                    <Package size={16} className="text-gray-400" /> Item Pesanan
                  </h4>
                  <div className="space-y-3">
                    {selectedOrder.items.map((item, idx) => (
                      <div key={idx} className="flex justify-between items-center text-sm">
                        <div className="flex gap-2">
                          <span className="font-bold text-gray-500">{item.qty}x</span>
                          <span className="text-gray-900">{item.title}</span>
                        </div>
                        <span className="font-medium text-gray-900">{formatCurrency(item.price)}</span>
                      </div>
                    ))}
                    <div className="border-t border-gray-200 pt-3 mt-3 flex justify-between items-center font-bold text-lg">
                      <span>Total</span>
                      <span>{formatCurrency(selectedOrder.total)}</span>
                    </div>
                  </div>
                </div>

                {/* Address */}
                <div>
                  <h4 className="text-sm font-bold text-gray-900 mb-2 flex items-center gap-2">
                    <MapPin size={16} className="text-gray-400" /> Alamat Pengiriman
                  </h4>
                  <p className="text-sm text-gray-600 bg-gray-50 p-3 rounded-xl border border-gray-100">
                    {selectedOrder.address}
                  </p>
                </div>

                {/* Actions */}
                <div className="pt-4 border-t border-gray-100 space-y-3 pb-8 lg:pb-0">
                  <h4 className="text-sm font-bold text-gray-900">Perbarui Status</h4>
                  <div className="grid grid-cols-2 gap-3">
                    {selectedOrder.status === "Paid" && (
                      <button
                        onClick={() => handleStatusChange(selectedOrder.id, "Shipped")}
                        className="px-4 py-2 bg-purple-600 text-white rounded-xl font-bold text-xs hover:bg-purple-700 transition">
                        Kirim Pesanan
                      </button>
                    )}
                    {selectedOrder.status === "Shipped" && (
                      <button
                        onClick={() => handleStatusChange(selectedOrder.id, "Delivered")}
                        className="px-4 py-2 bg-green-600 text-white rounded-xl font-bold text-xs hover:bg-green-700 transition">
                        Pesanan Selesai
                      </button>
                    )}
                    {selectedOrder.status === "Pending" && (
                      <button
                        onClick={() => handleStatusChange(selectedOrder.id, "Paid")}
                        className="px-4 py-2 bg-blue-600 text-white rounded-xl font-bold text-xs hover:bg-blue-700 transition">
                        Tandai Lunas
                      </button>
                    )}
                    {selectedOrder.status !== "Cancelled" && selectedOrder.status !== "Delivered" && (
                      <button
                        onClick={() => handleStatusChange(selectedOrder.id, "Cancelled")}
                        className="px-4 py-2 bg-red-50 text-red-600 border border-red-100 rounded-xl font-bold text-xs hover:bg-red-100 transition">
                        Batalkan Pesanan
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </>
        )}

        {/* Empty State for Desktop */}
        <div
          className={`hidden lg:block col-span-4 transition-all ${selectedOrder ? "hidden" : "block"}`}>
          <div className="bg-white p-8 rounded-3xl border border-gray-100 text-center sticky top-28 h-64 flex flex-col items-center justify-center">
            <Package className="text-gray-200 mb-4" size={48} />
            <p className="text-gray-400 font-medium">Pilih pesanan untuk melihat detail</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderManagementPage;
