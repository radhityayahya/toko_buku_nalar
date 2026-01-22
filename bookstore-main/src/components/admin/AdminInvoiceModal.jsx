import React from "react";
import { X, Printer } from "lucide-react";
import { formatCurrency } from "../../services/dataService";
import Logo from "../../assets/logo.svg";

const AdminInvoiceModal = ({ isOpen, onClose, invoice }) => {
  if (!isOpen || !invoice) return null;

  // Helper for safe access - matching User Invoice logic
  const buyerName = invoice.user?.name || invoice.user || "Pelanggan";
  const buyerEmail = invoice.user?.email || "-";
  // Admin data might not have address detail like 'full', 'phone' if it's from dummy,
  // so we fallback gracefully.
  const buyerAddress = invoice.address || "Alamat tidak tersedia";
  // If invoice.address is an object in some contexts, handle it:
  const displayAddress =
    typeof invoice.address === "object"
      ? invoice.address.full || invoice.address.street
      : invoice.address;

  const sellerName = "Bookstore Official";
  const orderDate = invoice.date ? new Date(invoice.date).toLocaleDateString("id-ID") : "-";
  const shippingMethod = "Reguler (Cashless)";
  const paymentMethod = "QRIS / Transfer"; // Standardize for now as per user design

  // Calculate totals if not present or inconsistent
  const subtotal = invoice.items.reduce((s, i) => s + i.price * (i.qty || i.quantity || 1), 0);
  const shippingCost = 15000;
  const serviceFee = 1000;
  const total = subtotal + shippingCost + serviceFee;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 print:p-0 print:bg-white print:block print:inset-auto">
      <div className="bg-white rounded-3xl w-full max-w-[800px] shadow-2xl overflow-hidden animate-fade-in print:shadow-none print:w-full print:max-w-none print:rounded-none flex flex-col max-h-[90vh]">
        {/* Header (Hidden in Print) */}
        <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-gray-50 print:hidden shrink-0">
          <h3 className="font-bold text-lg text-gray-900">Preview Faktur</h3>
          <button
            onClick={onClose}
            className="p-2 bg-white rounded-full text-gray-400 hover:text-gray-600 border border-gray-200 transition-colors">
            <X size={20} />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto p-8 print:p-0 font-sans text-[#333]">
          <div className="printable-area text-sm leading-relaxed">
            {/* Logo Header */}
            <div className="flex justify-center mb-6">
              <img src={Logo} alt="Bookstore Logo" className="h-10" />
            </div>

            <h2 className="text-lg font-bold mb-4 text-center">Nota Pesanan</h2>

            {/* Buyer/Seller Info Box */}
            <div className="bg-gray-50 p-4 mb-6 border-b border-gray-100 rounded-xl print:rounded-none">
              <div className="grid grid-cols-2 gap-8">
                <div>
                  <div className="flex mb-1">
                    <span className="font-bold w-32 shrink-0">Nama Pembeli:</span>
                    <span>{buyerName}</span>
                  </div>
                  <div className="flex mb-1">
                    <span className="font-bold w-32 shrink-0">Email:</span>
                    <span>{buyerEmail}</span>
                  </div>
                  <div className="flex mb-1">
                    <span className="font-bold w-32 shrink-0">Alamat:</span>
                    <span className="text-gray-600">{displayAddress}</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="flex justify-end mb-1">
                    <span className="font-bold mr-2">Nama Penjual:</span>
                    <span>{sellerName}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Transaction Strip */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8 text-xs md:text-sm">
              <div>
                <div className="font-bold mb-1">No. Pesanan</div>
                <div className="font-mono text-gray-600">#{invoice.id}</div>
              </div>
              <div>
                <div className="font-bold mb-1">Tanggal Transaksi</div>
                <div className="text-gray-600">{orderDate}</div>
              </div>
              <div>
                <div className="font-bold mb-1">Metode Pembayaran</div>
                <div className="text-gray-600">{paymentMethod}</div>
              </div>
              <div>
                <div className="font-bold mb-1">Jasa Kirim</div>
                <div className="text-gray-600">{shippingMethod}</div>
              </div>
            </div>

            {/* Items Table */}
            <h3 className="font-bold mb-3 text-sm border-b pb-2">Rincian Pesanan</h3>
            <table className="w-full mb-6">
              <thead>
                <tr className="text-xs text-gray-500 border-b border-gray-100">
                  <th className="text-left py-2 font-medium w-10">No.</th>
                  <th className="text-left py-2 font-medium">Produk</th>
                  <th className="text-right py-2 font-medium">Harga Produk</th>
                  <th className="text-center py-2 font-medium">Kuantitas</th>
                  <th className="text-right py-2 font-medium">Subtotal</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                {invoice.items.map((item, index) => (
                  <tr key={index} className="border-b border-gray-50 last:border-0">
                    <td className="py-3 text-gray-500 align-top">{index + 1}</td>
                    <td className="py-3 align-top">
                      <span className="font-bold block text-dark">{item.title}</span>
                      <span className="text-xs text-gray-500">{item.author}</span>
                    </td>
                    <td className="py-3 text-right align-top">{formatCurrency(item.price)}</td>
                    <td className="py-3 text-center align-top">{item.qty || item.quantity}</td>
                    <td className="py-3 text-right font-bold align-top">
                      {formatCurrency(item.price * (item.qty || item.quantity))}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Summary Section */}
            <div className="flex justify-end mb-10">
              <div className="w-full md:w-1/2 lg:w-1/3 space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Subtotal Pesanan</span>
                  <span className="font-medium text-right">{formatCurrency(subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Subtotal Pengiriman</span>
                  <span className="font-medium text-right">{formatCurrency(shippingCost)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Biaya Layanan</span>
                  <span className="font-medium text-right">{formatCurrency(serviceFee)}</span>
                </div>
                <div className="flex justify-between pt-3 border-t border-dotted border-gray-300">
                  <span className="font-bold text-lg">Total Pembayaran</span>
                  <span className="font-bold text-lg text-purple-600 text-right">
                    {formatCurrency(total)}
                  </span>
                </div>
              </div>
            </div>

            {/* Footer Warning/Info */}
            <div className="text-xs text-gray-400 mt-12 pt-6 border-t border-gray-100">
              <p className="mb-1">
                Biaya-biaya yang ditagihkan oleh Bookstore (jika ada) sudah termasuk PPN.
              </p>
              <p>
                Faktur ini sah dan diterbitkan oleh komputer. Silakan simpan sebagai bukti transaksi.
              </p>
            </div>

            {/* Company Info Footer */}
            <div className="mt-8 text-[10px] text-gray-400 font-mono">
              <p className="font-bold">PT Bookstore Indonesia</p>
              <p>Menara Cakrawala Lt. 12</p>
              <p>Jl. M.H. Thamrin No. 9, Jakarta Pusat</p>
              <p>NPWP: 01.234.567.8-901.000</p>
            </div>
          </div>
        </div>

        {/* Footer Actions (Hidden in Print) */}
        <div className="p-4 border-t border-gray-100 bg-gray-50 flex justify-end gap-3 print:hidden shrink-0">
          <button
            onClick={onClose}
            className="px-6 py-3 rounded-xl border border-gray-200 text-gray-600 font-bold text-sm hover:bg-white hover:border-gray-300 transition-all">
            Tutup
          </button>
          <button
            onClick={() => window.print()}
            className="px-6 py-3 rounded-xl bg-gray-900 text-white font-bold text-sm hover:bg-black transition-all flex items-center gap-2 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5">
            <Printer size={18} /> Cetak Faktur
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdminInvoiceModal;
