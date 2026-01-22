import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import {
  CheckCircle,
  Clock,
  Package,
  Truck,
  MapPin,
  ChevronLeft,
  CreditCard,
  AlertTriangle,
  Star,
  ArrowRight,
  Copy,
  XCircle,
  Check,
  FileText,
} from "lucide-react";
import { formatCurrency } from "../../services/dataService";
const OrderDetailPage = () => {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  useEffect(() => {
    const mockOrders = {
      ORD17001: {
        id: "ORD17001",
        date: "12 Jan 2026, 14:30",
        status: "Delivered",
        paymentStatus: "Paid",
        total: 156000,
        address: {
          name: "John Doe",
          phone: "081234567890",
          full: "Jl. Jendral Sudirman No. 1, Jakarta Selatan, DKI Jakarta",
        },
        items: [
          {
            title: "Laskar Pelangi",
            author: "Andrea Hirata",
            qty: 1,
            price: 85000,
            image: "https://via.placeholder.com/80",
          },
          {
            title: "Bumi Manusia",
            author: "Pramoedya A. Toer",
            qty: 1,
            price: 71000,
            image: "https://via.placeholder.com/80",
          },
        ],
        timeline: [
          { title: "Pesanan Dibuat", date: "12 Jan, 14:30", completed: true },
          { title: "Pembayaran Dikonfirmasi", date: "12 Jan, 14:35", completed: true },
          { title: "Diproses Penjual", date: "12 Jan, 16:00", completed: true },
          { title: "Diserahkan ke Kurir", date: "13 Jan, 09:00", completed: true },
          { title: "Paket Diterima", date: "14 Jan, 10:00", completed: true },
        ],
      },
      ORD16988: {
        id: "ORD16988",
        date: "10 Dec 2025, 10:00",
        status: "Processing", // Or "Shipped"
        paymentStatus: "Paid",
        total: 85000,
        address: {
          name: "John Doe",
          phone: "081234567890",
          full: "Jl. Asia Afrika No. 10, Bandung, Jawa Barat",
        },
        items: [
          {
            title: "Atomic Habits",
            author: "James Clear",
            qty: 1,
            price: 85000,
            image: "https://via.placeholder.com/80",
          },
        ],
        timeline: [
          { title: "Pesanan Dibuat", date: "10 Dec, 10:00", completed: true },
          { title: "Pembayaran Dikonfirmasi", date: "10 Dec, 10:05", completed: true },
          { title: "Diproses Penjual", date: "Currently", completed: true, current: true },
          { title: "Diserahkan ke Kurir", date: "-", completed: false },
          { title: "Paket Diterima", date: "-", completed: false },
        ],
      },
      ORD17684: {
        id: "ORD17684",
        date: "14 Jan 2026, 08:30",
        status: "Waiting for Payment",
        paymentStatus: "Unpaid",
        expiry: "15 Jan 2026, 08:30",
        total: 120000,
        address: {
          name: "John Doe",
          phone: "081234567890",
          full: "Jl. Jendral Sudirman No. 1, Jakarta Selatan",
        },
        items: [
          {
            title: "Filosofi Teras",
            author: "Henry Manampiring",
            qty: 1,
            price: 120000,
            image: "https://via.placeholder.com/80",
          },
        ],
        timeline: [],
      },
      ORD16800: {
        id: "ORD16800",
        date: "05 Nov 2025, 08:00",
        status: "Cancelled",
        paymentStatus: "Unpaid",
        total: 250000,
        address: {
          name: "John Doe",
          phone: "081234567890",
          full: "Jl. Jendral Sudirman No. 1, Jakarta Selatan",
        },
        items: [
          {
            title: "Clean Code",
            author: "Robert C. Martin",
            qty: 1,
            price: 250000,
            image: "https://via.placeholder.com/80",
          },
        ],
        timeline: [],
      },
    };
    setOrder(mockOrders[id] || mockOrders["ORD17001"]);
  }, [id]);
  if (!order) return <div className="p-10 text-center">Loading...</div>;
  const renderStatusBadge = () => {
    switch (order.status) {
      case "Delivered":
        return (
          <span className="bg-green-100 text-green-700 px-4 py-1.5 rounded-full text-sm font-bold flex items-center gap-2">
            <CheckCircle size={16} /> Selesai
          </span>
        );
      case "Processing":
        return (
          <span className="bg-blue-100 text-blue-700 px-4 py-1.5 rounded-full text-sm font-bold flex items-center gap-2">
            <Package size={16} /> Diproses
          </span>
        );
      case "Waiting for Payment":
      case "Unpaid":
        return (
          <span className="bg-orange-100 text-orange-700 px-4 py-1.5 rounded-full text-sm font-bold flex items-center gap-2">
            <Clock size={16} /> Menunggu Pembayaran
          </span>
        );
      case "Cancelled":
        return (
          <span className="bg-red-100 text-red-700 px-4 py-1.5 rounded-full text-sm font-bold flex items-center gap-2">
            <XCircle size={16} /> Dibatalkan
          </span>
        );
      default:
        return (
          <span className="bg-gray-100 text-gray-700 px-4 py-1.5 rounded-full text-sm font-bold">
            {order.status}
          </span>
        );
    }
  };
  return (
    <div className="bg-[#FCFCFD] min-h-screen font-sans pb-20">
      <div className="container mx-auto max-w-[1000px] px-4 md:px-6 py-8">
        <div
          className="mb-8 md:mb-12 overflow-x-auto pb-10 md:pb-0"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}>
          <div className="flex items-center justify-center max-w-4xl mx-auto min-w-[320px]">
            {[
              { step: 1, label: "Ringkasan", active: true, completed: true },
              { step: 2, label: "Checkout", active: true, completed: true },
              {
                step: 3,
                label: "Pembayaran",
                active: ["Unpaid", "Waiting for Payment"].includes(order.status),
                completed:
                  order.paymentStatus === "Paid" ||
                  ["Processing", "Delivered", "Shipped"].includes(order.status),
              },
              {
                step: 4,
                label: "Pengiriman",
                active: ["Processing", "Shipped"].includes(order.status),
                completed: order.status === "Delivered",
              },
            ].map((item, index, arr) => (
              <div key={item.step} className="flex items-center flex-1 last:flex-none">
                <div className="flex flex-col items-center relative">
                  <div
                    className={`w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center font-bold z-10 transition-colors text-xs md:text-base ${
                      item.active || item.completed ? "bg-primary text-white" : "bg-gray-200 text-gray"
                    }`}>
                    {item.completed ? (
                      <Check size={16} className="md:w-[20px] md:h-[20px]" />
                    ) : (
                      item.step
                    )}
                  </div>
                  <span
                    className={`text-[10px] md:text-sm font-medium mt-2 absolute -bottom-6 w-24 md:w-32 text-center leading-tight ${
                      item.active ? "text-primary" : "text-gray"
                    }`}>
                    {item.label}
                  </span>
                </div>
                {index < arr.length - 1 && (
                  <div
                    className={`h-1 w-full mx-1 md:mx-2 rounded-full ${
                      item.completed ? "bg-primary" : "bg-gray-200"
                    }`}></div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-start md:items-center gap-4 mb-6 md:mb-8">
          <div className="flex items-center gap-4 w-full md:w-auto">
            <Link
              to="/profile"
              className="w-10 h-10 bg-white border border-gray-200 rounded-xl flex items-center justify-center hover:bg-gray-50 transition flex-shrink-0">
              <ChevronLeft size={24} className="text-dark" />
            </Link>
            <div>
              <h1 className="text-xl md:text-2xl font-extrabold text-dark">Detail Pesanan</h1>
              <p className="text-gray text-xs md:text-sm">
                ID Pesanan: <span className="font-bold text-dark">{order.id}</span>
              </p>
            </div>
          </div>
          <div className="md:ml-auto w-full md:w-auto">{renderStatusBadge()}</div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            {(order.status === "Unpaid" || order.status === "Waiting for Payment") && (
              <div className="bg-orange-50 border border-orange-200 rounded-2xl p-6 text-center animate-pulse">
                <Clock size={48} className="text-orange-500 mx-auto mb-3" />
                <h2 className="text-xl font-bold text-dark mb-2">Selesaikan Pembayaran</h2>
                <p className="text-gray-600 mb-6">
                  Pesanan Anda akan dibatalkan otomatis jika pembayaran tidak diterima sebelum{" "}
                  <span className="font-bold">{order.expiry}</span>.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link
                    to={`/payment/qris/${order.id}`}
                    className="bg-primary text-white px-8 py-3 rounded-xl font-bold shadow-lg shadow-primary/20 hover:scale-105 transition-transform flex items-center justify-center gap-2">
                    <CreditCard size={20} /> Bayar Sekarang
                  </Link>
                  <button className="bg-white border border-gray-200 text-gray-700 px-6 py-3 rounded-xl font-bold hover:bg-gray-50">
                    Cek Cara Pembayaran
                  </button>
                </div>
              </div>
            )}
            {order.status === "Cancelled" && (
              <div className="bg-red-50 border border-red-200 rounded-2xl p-6 text-center">
                <XCircle size={48} className="text-red-500 mx-auto mb-3" />
                <h2 className="text-xl font-bold text-dark mb-2">Pesanan Dibatalkan</h2>
                <p className="text-gray-600 mb-6">
                  Pesanan ini telah dibatalkan karena batas waktu pembayaran telah habis atau dibatalkan
                  oleh user.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link
                    to="/bookstore"
                    className="bg-white border border-gray-200 text-gray-700 px-6 py-3 rounded-xl font-bold hover:bg-gray-50 flex items-center gap-2">
                    <Package size={20} /> Beli Lagi
                  </Link>
                </div>
              </div>
            )}
            {["Processing", "Shipped", "Delivered"].includes(order.status) && (
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <h3 className="font-bold text-lg mb-6 flex items-center gap-2">
                  <Truck className="text-primary" size={20} /> Status Pengiriman
                </h3>
                <div className="relative pl-4 border-l-2 border-gray-100 space-y-8 ml-2">
                  {order.timeline.map((step, idx) => (
                    <div key={idx} className="relative">
                      <div
                        className={`absolute -left-[25px] top-0 w-4 h-4 rounded-full border-2 ${
                          step.completed ? "bg-primary border-primary" : "bg-white border-gray-300"
                        } ring-4 ring-white`}></div>
                      <div className={`${step.completed ? "opacity-100" : "opacity-50"}`}>
                        <h4
                          className={`font-bold text-sm leading-none ${
                            step.current ? "text-primary" : "text-dark"
                          }`}>
                          {step.title}
                        </h4>
                        <p className="text-xs text-gray mt-1">{step.date}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <h3 className="font-bold text-lg mb-6 flex items-center gap-2">
                <Package className="text-primary" size={20} /> Rincian Produk
              </h3>
              <div className="space-y-4">
                {order.items.map((item, idx) => (
                  <div key={idx} className="flex gap-4 py-2">
                    <div className="w-16 h-20 bg-gray-200 rounded-lg flex-shrink-0"></div>
                    <div className="flex-1">
                      <h4 className="font-bold text-dark line-clamp-2">{item.title}</h4>
                      <p className="text-xs text-gray mb-1">{item.author}</p>
                      <div className="flex justify-between items-center mt-2">
                        <span className="text-sm font-medium text-gray-500">
                          {item.qty} x {formatCurrency(item.price)}
                        </span>
                        <span className="font-bold text-primary">
                          {formatCurrency(item.qty * item.price)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            {order.status === "Delivered" && (
              <div className="bg-gradient-to-r from-primary/5 to-primary/10 rounded-2xl p-6 border border-primary/20 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <h3 className="font-bold text-dark mb-1">Puas dengan pesanan Anda?</h3>
                  <p className="text-sm text-gray">Beri ulasan untuk mendapatkan koin!</p>
                </div>
                <button className="bg-white text-primary border border-primary px-6 py-2 rounded-xl font-bold text-sm hover:bg-primary hover:text-white transition-colors flex items-center gap-2">
                  <Star size={16} /> Tulis Ulasan
                </button>
              </div>
            )}
          </div>
          <div className="space-y-6">
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                <MapPin className="text-primary" size={20} /> Info Pengiriman
              </h3>
              <div className="text-sm space-y-1">
                <p className="font-bold text-dark">{order.address.name}</p>
                <p className="text-gray">{order.address.phone}</p>
                <p className="text-gray-600 mt-2 leading-relaxed">{order.address.full}</p>
              </div>
              {["Processing", "Shipped"].includes(order.status) && (
                <div className="mt-4 pt-4 border-t border-gray-100">
                  <p className="text-xs text-gray mb-1">No. Resi</p>
                  <div className="flex items-center gap-2 font-mono font-bold text-dark bg-gray-50 p-2 rounded-lg">
                    JP1234567890{" "}
                    <Copy size={14} className="text-gray cursor-pointer hover:text-primary" />
                  </div>
                </div>
              )}
            </div>
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-bold text-lg">Rincian Pembayaran</h3>
                <Link
                  to={`/invoice/${order.id}`}
                  state={{ order: order }}
                  className="text-primary text-sm font-bold flex items-center gap-1 hover:underline">
                  <FileText size={16} /> Lihat Invoice
                </Link>
              </div>
              <div className="space-y-3 text-sm pb-4 border-b border-gray-100">
                <div className="flex justify-between">
                  <span className="text-gray">Metode Pembayaran</span>
                  <span className="font-medium text-dark">
                    {order.status === "Unpaid" ? "-" : "QRIS"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray">
                    Total Harga ({order.items.reduce((s, i) => s + i.qty, 0)} barang)
                  </span>
                  <span className="font-medium">
                    {formatCurrency(order.items.reduce((s, i) => s + i.price * i.qty, 0))}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray">Total Ongkos Kirim</span>
                  <span className="font-medium">{formatCurrency(15000)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray">Biaya Layanan</span>
                  <span className="font-medium">{formatCurrency(1000)}</span>
                </div>
              </div>
              <div className="pt-4 flex justify-between items-center">
                <span className="font-bold text-lg text-dark">Total Belanja</span>
                <span className="font-bold text-xl text-primary">{formatCurrency(order.total)}</span>
              </div>
            </div>
            <div className="text-center">
              <button className="text-gray-500 text-sm hover:text-primary font-medium">
                Butuh bantuan? Hubungi CS
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default OrderDetailPage;
