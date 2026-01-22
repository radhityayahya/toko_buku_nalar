import { useParams, Link, useLocation } from "react-router-dom";
import { formatCurrency } from "../../services/dataService";
import { Printer, ArrowLeft } from "lucide-react";
import { useState, useEffect } from "react";
import Logo from "../../assets/logo.svg";

const InvoiceDetail = () => {
  const { id } = useParams();
  const location = useLocation();
  const [invoice, setInvoice] = useState(null);

  useEffect(() => {
    if (location.state?.order) {
      setInvoice(location.state.order);
      return;
    }
    const transactions = JSON.parse(localStorage.getItem("bookstore_transactions") || "[]");
    const found = transactions.find((t) => t.id === id);
    setInvoice(found);
  }, [id, location.state]);

  if (!invoice) {
    return <div className="text-center py-12">Memuat Faktur...</div>;
  }

  // Helper for safe access
  const buyerName = invoice.user || invoice.address?.name || "Pelanggan";
  const buyerPhone = invoice.address?.phone || "-";
  const buyerAddress = invoice.address?.full || invoice.address?.street || "Alamat tidak tersedia";
  const sellerName = "Bookstore Official"; // Static for now
  const orderDate = invoice.date ? new Date(invoice.date).toLocaleDateString("id-ID") : "-";
  const shippingMethod = "Reguler (Cashless)"; // Mock
  const paymentMethod = invoice.paymentStatus === "Paid" ? "QRIS / Transfer" : "Belum Dibayar";

  return (
    <div className="bg-gray-100 min-h-screen py-8 font-sans text-[#333]">
      <div className="max-w-[800px] mx-auto">
        <div className="mb-6 hidden-print px-4">
          <Link to="/" className="flex items-center gap-2 text-gray-500 hover:text-primary">
            <ArrowLeft size={16} /> Kembali ke Beranda
          </Link>
        </div>

        <div className="bg-white p-8 shadow-sm printable-area text-sm leading-relaxed">
          {/* Logo Header */}
          <div className="flex justify-center mb-6">
            <img src={Logo} alt="Bookstore Logo" className="h-10" />
          </div>

          <h2 className="text-lg font-bold mb-4">Nota Pesanan</h2>

          {/* Buyer/Seller Info Box */}
          <div className="bg-gray-50 p-4 mb-6 border-b border-gray-100">
            <div className="grid grid-cols-2 gap-8">
              <div>
                <div className="flex mb-1">
                  <span className="font-bold w-32">Nama Pembeli:</span>
                  <span>{buyerName}</span>
                </div>
                <div className="flex mb-1">
                  <span className="font-bold w-32 shrink-0">Alamat Pembeli:</span>
                  <span className="text-gray-600">{buyerAddress}</span>
                </div>
                <div className="flex">
                  <span className="font-bold w-32">No. Handphone:</span>
                  <span>{buyerPhone}</span>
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
          <div className="grid grid-cols-4 gap-4 mb-8 text-xs md:text-sm">
            <div>
              <div className="font-bold mb-1">No. Pesanan</div>
              <div className="font-mono text-gray-600">{invoice.id}</div>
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
                  <td className="py-3 text-center align-top">{item.quantity}</td>
                  <td className="py-3 text-right font-bold align-top">
                    {formatCurrency(item.price * item.quantity)}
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
                <span className="font-medium text-right">
                  {formatCurrency(invoice.items.reduce((s, i) => s + i.price * i.qty, 0))}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Subtotal Pengiriman</span>
                <span className="font-medium text-right">{formatCurrency(15000)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Biaya Layanan</span>
                <span className="font-medium text-right">{formatCurrency(1000)}</span>
              </div>
              <div className="flex justify-between pt-3 border-t border-dotted border-gray-300">
                <span className="font-bold text-lg">Total Pembayaran</span>
                <span className="font-bold text-lg text-primary text-right">
                  {formatCurrency(invoice.total)}
                </span>
              </div>
            </div>
          </div>

          {/* Footer Warning/Info */}
          <div className="text-xs text-gray-400 mt-12 pt-6 border-t border-gray-100">
            <p className="mb-1">
              Biaya-biaya yang ditagihkan oleh Bookstore (jika ada) sudah termasuk PPN.
            </p>
            <p>Faktur ini sah dan diterbitkan oleh komputer. Silakan simpan sebagai bukti transaksi.</p>
          </div>

          {/* Company Info Footer */}
          <div className="mt-8 text-[10px] text-gray-400 font-mono">
            <p className="font-bold">PT Bookstore Indonesia</p>
            <p>Menara Cakrawala Lt. 12</p>
            <p>Jl. M.H. Thamrin No. 9, Jakarta Pusat</p>
            <p>NPWP: 01.234.567.8-901.000</p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="text-center flex justify-center gap-4 mt-8 hidden-print pb-12">
          <button
            onClick={() => window.print()}
            className="flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-xl font-bold hover:bg-opacity-90 transition">
            <Printer size={18} /> Cetak Faktur
          </button>
        </div>
      </div>
    </div>
  );
};

export default InvoiceDetail;
