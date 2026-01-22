import { useState, useEffect } from "react";
import { useParams, useLocation, useNavigate, Link } from "react-router-dom";
import { formatCurrency } from "../../services/dataService";
import { Clock, CheckCircle2, XCircle, Copy, ArrowLeft, Check } from "lucide-react";
import { useToast } from "../../context/ToastContext";
import ConfirmationModal from "../../components/ui/ConfirmationModal";

const PaymentQRISPage = () => {
  const { orderId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const orderData = location.state?.order || {};
  const toast = useToast();

  const [timeLeft, setTimeLeft] = useState(15 * 60); // 15 minutes in seconds
  const [paymentStatus, setPaymentStatus] = useState("pending"); // pending, checking, success, failed
  const [showConfirmModal, setShowConfirmModal] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setPaymentStatus("failed");
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  const handleManualConfirmation = () => {
    setShowConfirmModal(true);
  };

  const processPaymentConfirmation = () => {
    setShowConfirmModal(false);
    setPaymentStatus("checking");
    setTimeout(() => {
      setPaymentStatus("success");
      setTimeout(() => {
        navigate(`/order/success/${orderId}`, { state: { order: orderData }, replace: true });
      }, 2000);
    }, 1500);
  };

  const handleCheckPayment = () => {
    setPaymentStatus("checking");

    // Simulate payment check
    setTimeout(() => {
      // Randomly success or show message
      const success = Math.random() > 0.3; // 70% success rate for demo
      if (success) {
        setPaymentStatus("success");
        setTimeout(() => {
          navigate(`/order/success/${orderId}`, { state: { order: orderData } });
        }, 2000);
      } else {
        toast.error("Pembayaran belum terdeteksi. Silakan coba lagi atau scan QR code.");
        setPaymentStatus("pending");
      }
    }, 2000);
  };

  const handleCopyQRCode = () => {
    const qrText = `QRIS://payment/${orderId}`;
    navigator.clipboard.writeText(qrText);
    toast.success("QR Code text copied!");
  };

  return (
    <div className="bg-[#FCFCFD] min-h-screen">
      <ConfirmationModal
        isOpen={showConfirmModal}
        onClose={() => setShowConfirmModal(false)}
        onConfirm={processPaymentConfirmation}
        title="Konfirmasi Pembayaran"
        message="Apakah Anda yakin sudah melakukan pembayaran melalui QRIS?"
        confirmText="Ya, Sudah Bayar"
        cancelText="Batal"
      />
      <div className="container mx-auto max-w-[1200px] px-4 md:px-6 py-8">
        {/* Improved Progress Stepper */}
        <div
          className="mb-8 md:mb-12 overflow-x-auto pb-10 md:pb-0"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}>
          <div className="flex items-center justify-center max-w-4xl mx-auto min-w-[320px]">
            {[
              { step: 1, label: "Ringkasan", active: true, completed: true },
              { step: 2, label: "Checkout", active: true, completed: true },
              { step: 3, label: "Pembayaran", active: true, completed: false },
              { step: 4, label: "Pengiriman", active: false, completed: false },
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

        {/* Back Button */}
        <Link
          to="/profile"
          className="inline-flex items-center gap-2 text-gray hover:text-primary mb-6 md:mb-8 text-sm md:text-base">
          <ArrowLeft size={18} /> Kembali ke Pesanan Saya
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* QR Code Section - Top on Mobile, Left on Desktop */}
          <div className="col-span-1 lg:col-span-7">
            <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm text-center">
              <h2 className="text-2xl md:text-3xl font-bold mb-2">Scan QRIS untuk Bayar</h2>
              <p className="text-gray mb-8 text-sm md:text-base">
                Gunakan aplikasi mobile banking atau e-wallet Anda
              </p>

              {/* Timer */}
              <div className="inline-flex items-center gap-2 bg-[#FFF3E0] text-[#F57C00] px-4 md:px-6 py-3 rounded-xl mb-8">
                <Clock size={20} />
                <span className="font-bold text-lg">
                  {String(minutes).padStart(2, "0")}:{String(seconds).padStart(2, "0")}
                </span>
                <span className="text-sm">waktu tersisa</span>
              </div>

              {/* QR Code - Simple SVG representation */}
              <div className="bg-white p-4 md:p-8 rounded-2xl shadow-lg inline-block mb-6 border-4 border-gray-100 max-w-full">
                <svg viewBox="0 0 300 300" className="w-[200px] h-[200px] md:w-[300px] md:h-[300px]">
                  {/* Background */}
                  <rect width="300" height="300" fill="white" />

                  {/* QR Pattern - Simplified representation */}
                  {/* Top-left positioning square */}
                  <rect x="20" y="20" width="80" height="80" fill="black" />
                  <rect x="30" y="30" width="60" height="60" fill="white" />
                  <rect x="40" y="40" width="40" height="40" fill="black" />

                  {/* Top-right positioning square */}
                  <rect x="200" y="20" width="80" height="80" fill="black" />
                  <rect x="210" y="30" width="60" height="60" fill="white" />
                  <rect x="220" y="40" width="40" height="40" fill="black" />

                  {/* Bottom-left positioning square */}
                  <rect x="20" y="200" width="80" height="80" fill="black" />
                  <rect x="30" y="210" width="60" height="60" fill="white" />
                  <rect x="40" y="220" width="40" height="40" fill="black" />

                  {/* Random pattern blocks to simulate QR code */}
                  {Array.from({ length: 100 }).map((_, i) => {
                    const x = 120 + (i % 10) * 15;
                    const y = 120 + Math.floor(i / 10) * 15;
                    const show = Math.random() > 0.5;
                    return show ? (
                      <rect key={i} x={x} y={y} width="12" height="12" fill="black" />
                    ) : null;
                  })}

                  {/* QRIS Logo in center */}
                  <rect
                    x="130"
                    y="130"
                    width="40"
                    height="40"
                    fill="white"
                    stroke="black"
                    strokeWidth="2"
                  />
                  <text x="150" y="155" fontSize="12" fontWeight="bold" textAnchor="middle" fill="black">
                    QR
                  </text>
                </svg>
              </div>

              <button
                onClick={handleCopyQRCode}
                className="flex items-center gap-2 mx-auto text-primary hover:text-opacity-80 mb-8 text-sm md:text-base">
                <Copy size={18} /> Salin Kode QR
              </button>

              {/* Payment Status */}
              {paymentStatus === "checking" && (
                <div className="bg-blue-50 text-blue-700 px-6 py-4 rounded-xl mb-6">
                  <div className="animate-spin w-8 h-8 border-4 border-blue-700 border-t-transparent rounded-full mx-auto mb-3"></div>
                  <p className="font-medium">Mengecek status pembayaran...</p>
                </div>
              )}

              {paymentStatus === "success" && (
                <div className="bg-green-50 text-green-700 px-6 py-4 rounded-xl mb-6 flex items-center gap-3 justify-center">
                  <CheckCircle2 size={24} />
                  <p className="font-bold text-lg">Pembayaran Berhasil!</p>
                </div>
              )}

              {paymentStatus === "failed" && (
                <div className="bg-red-50 text-red-700 px-6 py-4 rounded-xl mb-6 flex items-center gap-3 justify-center">
                  <XCircle size={24} />
                  <p className="font-bold">Waktu pembayaran habis</p>
                </div>
              )}

              <div className="flex flex-col gap-3">
                <button
                  onClick={handleManualConfirmation}
                  disabled={
                    paymentStatus === "checking" || paymentStatus === "success" || timeLeft === 0
                  }
                  className="w-full bg-primary text-white py-4 rounded-xl font-bold text-lg hover:bg-opacity-90 transition disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-primary/20 mb-4 action-button">
                  Sudah Bayar
                </button>

                <button
                  onClick={handleCheckPayment}
                  disabled={
                    paymentStatus === "checking" || paymentStatus === "success" || timeLeft === 0
                  }
                  className="w-full bg-white border border-gray-200 text-gray-700 py-4 rounded-xl font-bold text-lg hover:bg-gray-50 transition disabled:opacity-50 disabled:cursor-not-allowed">
                  Cek Status Pembayaran
                </button>
              </div>

              <div className="mt-6 text-sm text-gray">
                <p>
                  Atau hubungi CS jika ada kendala:{" "}
                  <span className="text-primary font-medium">0812-3456-7890</span>
                </p>
              </div>
            </div>

            {/* Instructions */}
            <div className="bg-[#F1F0FF] rounded-2xl p-6 mt-6">
              <h3 className="font-bold text-lg mb-4">Cara Pembayaran</h3>
              <ol className="space-y-3 text-sm">
                <li className="flex gap-3">
                  <span className="w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center flex-shrink-0 text-xs font-bold">
                    1
                  </span>
                  <span>Buka aplikasi mobile banking atau e-wallet yang mendukung QRIS</span>
                </li>
                <li className="flex gap-3">
                  <span className="w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center flex-shrink-0 text-xs font-bold">
                    2
                  </span>
                  <span>Pilih menu "Scan QR" atau "QRIS"</span>
                </li>
                <li className="flex gap-3">
                  <span className="w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center flex-shrink-0 text-xs font-bold">
                    3
                  </span>
                  <span>Scan QR Code yang ditampilkan di atas</span>
                </li>
                <li className="flex gap-3">
                  <span className="w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center flex-shrink-0 text-xs font-bold">
                    4
                  </span>
                  <span>Konfirmasi pembayaran di aplikasi Anda</span>
                </li>
                <li className="flex gap-3">
                  <span className="w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center flex-shrink-0 text-xs font-bold">
                    5
                  </span>
                  <span>Klik "Sudah Bayar" atau "Cek Status Pembayaran" setelah selesai</span>
                </li>
              </ol>
            </div>
          </div>

          {/* Order Summary - Bottom on Mobile, Right on Desktop */}
          <div className="col-span-1 lg:col-span-5">
            <div className="bg-white rounded-2xl p-6 shadow-sm sticky top-24">
              <h3 className="text-xl font-bold mb-6">Ringkasan Pesanan</h3>

              <div className="mb-6 pb-6 border-b border-gray-100">
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-gray">Order ID</span>
                  <span className="font-mono font-bold">{orderId}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray">Metode Pembayaran</span>
                  <span className="font-medium">QRIS</span>
                </div>
              </div>

              <div className="mb-6 pb-6 border-b border-gray-100">
                <h4 className="font-bold mb-3">Informasi Pembeli</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray">Nama</span>
                    <span className="font-medium">
                      {orderData.firstName} {orderData.lastName}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray">Email</span>
                    <span className="font-medium text-xs">{orderData.email}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray">Telepon</span>
                    <span className="font-medium">{orderData.phone}</span>
                  </div>
                </div>
              </div>

              <div className="mb-6">
                <div className="flex justify-between items-center">
                  <span className="text-lg font-bold">Total Pembayaran</span>
                  <span className="text-3xl font-bold text-primary">
                    {formatCurrency(orderData.total || 0)}
                  </span>
                </div>
              </div>

              <div className="bg-[#FFF3E0] p-4 rounded-xl">
                <p className="text-sm text-[#F57C00]">
                  <strong>Penting:</strong> Pastikan nominal yang Anda bayar sesuai dengan total di atas
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentQRISPage;
