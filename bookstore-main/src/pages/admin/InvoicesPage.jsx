import { useState, useEffect } from "react";
import { dummyTransactions, formatCurrency } from "../../services/dataService";
import { Eye, Search, Printer } from "lucide-react";
import AdminInvoiceModal from "../../components/admin/AdminInvoiceModal";

const InvoicesPage = () => {
  const [invoices, setInvoices] = useState([]);
  const [selectedInvoice, setSelectedInvoice] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const localSales = JSON.parse(localStorage.getItem("bookstore_transactions") || "[]");
    // Merge and simple unique ID check if needed, for now just combine
    const allData = [...localSales, ...dummyTransactions];

    // Reverse to show latest first
    setInvoices(allData.sort((a, b) => new Date(b.date) - new Date(a.date)));
  }, []);

  const handleViewInvoice = (invoice) => {
    setSelectedInvoice(invoice);
    setIsModalOpen(true);
  };

  const filteredInvoices = invoices.filter(
    (inv) =>
      inv.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (inv.user.name || inv.user).toLowerCase().includes(searchTerm.toLowerCase()),
  );

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Invoice Digital</h1>
          <p className="text-gray-500 text-sm">Kelola dan cetak faktur pelanggan</p>
        </div>
        <div className="flex gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Cari No. Invoice / Nama..."
              className="pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/20 w-64 shadow-sm"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="card overflow-hidden bg-white rounded-3xl border border-gray-100 shadow-sm p-0">
        <div className="overflow-x-auto">
          <table
            className="w-full text-left min-w-[600px]"
            style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead className="bg-gray-50/50 border-b border-gray-100">
              <tr>
                <th className="p-4 font-bold text-xs text-gray-400 uppercase tracking-wider">
                  No. Invoice
                </th>
                <th className="p-4 font-bold text-xs text-gray-400 uppercase tracking-wider">Tanggal</th>
                <th className="p-4 font-bold text-xs text-gray-400 uppercase tracking-wider">Kepada</th>
                <th className="p-4 font-bold text-xs text-gray-400 uppercase tracking-wider">Total</th>
                <th className="p-4 font-bold text-xs text-gray-400 uppercase tracking-wider">Status</th>
                <th className="p-4 font-bold text-xs text-gray-400 uppercase tracking-wider text-right">
                  Aksi
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredInvoices.map((inv) => (
                <tr
                  key={inv.id}
                  className="border-b border-gray-50 hover:bg-gray-50 transition-colors group">
                  <td className="p-4 text-sm font-bold text-gray-900">#{inv.id}</td>
                  <td className="p-4 text-sm text-gray-500">
                    {new Date(inv.date).toLocaleDateString()}
                  </td>
                  <td className="p-4 text-sm font-medium text-gray-900">{inv.user.name || inv.user}</td>
                  <td className="p-4 text-sm font-bold text-gray-900">{formatCurrency(inv.total)}</td>
                  <td className="p-4 text-sm">
                    <span
                      className={`px-2.5 py-1 rounded-lg text-xs font-bold border ${
                        inv.status === "Paid" || inv.status === "Completed"
                          ? "bg-green-50 text-green-600 border-green-100"
                          : "bg-red-50 text-red-600 border-red-100"
                      }`}>
                      {inv.status || "Paid"}
                    </span>
                  </td>
                  <td className="p-4 text-right">
                    <button
                      onClick={() => handleViewInvoice(inv)}
                      className="p-2 text-gray-400 hover:text-purple-600 hover:bg-purple-50 rounded-lg transition-all"
                      title="Lihat Detail & Cetak">
                      <Eye size={18} />
                    </button>
                  </td>
                </tr>
              ))}
              {filteredInvoices.length === 0 && (
                <tr>
                  <td colSpan="6" className="py-20 text-center text-gray-400">
                    Tidak ada invoice ditemukan.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Invoice Modal */}
      <AdminInvoiceModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        invoice={selectedInvoice}
      />
    </div>
  );
};
export default InvoicesPage;
