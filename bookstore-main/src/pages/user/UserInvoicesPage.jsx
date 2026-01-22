import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { formatCurrency } from "../../services/dataService";
import { FileText, ChevronRight } from "lucide-react";

const UserInvoicesPage = () => {
  const { user } = useAuth();
  const [invoices, setInvoices] = useState([]);

  useEffect(() => {
    const transactions = JSON.parse(localStorage.getItem("bookstore_transactions") || "[]");
    // Filter by user
    const userTx = transactions
      .filter((t) => t.user === user.username || t.user === user.name)
      .reverse();
    // Handle both username/name just in case
    setInvoices(userTx);
  }, [user]);

  if (invoices.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="inline-flex justify-center items-center w-16 h-16 bg-gray-100 rounded-full mb-4">
          <FileText size={32} className="text-gray-400" />
        </div>
        <h2 className="text-xl font-bold mb-2">Belum Ada Faktur</h2>
        <p className="text-muted mb-6">Anda belum melakukan pembelian apa pun.</p>
        <Link to="/bookstore" className="btn btn-primary">
          Mulai Belanja
        </Link>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: "800px", margin: "0 auto" }}>
      <h1 className="text-2xl font-bold mb-6">Pesanan Saya</h1>
      <div className="flex flex-col gap-4">
        {invoices.map((invoice) => (
          <Link
            key={invoice.id}
            to={`/invoice/${invoice.id}`}
            className="card hover:shadow-md transition-shadow"
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              textDecoration: "none",
            }}>
            <div className="flex items-center gap-4">
              <div
                className="bg-blue-50 p-3 rounded"
                style={{ backgroundColor: "#eff6ff", borderRadius: "50%" }}>
                <FileText size={20} className="text-primary" />
              </div>
              <div>
                <p className="font-bold">Pesanan #{invoice.id}</p>
                <p className="text-sm text-muted">{new Date(invoice.date).toLocaleDateString()}</p>
              </div>
            </div>
            <div className="flex items-center gap-6">
              <div className="text-right">
                <span className="block font-bold">{formatCurrency(invoice.total)}</span>
                <span className="text-xs px-2 py-1 rounded bg-green-100 text-green-700 font-medium">
                  Lunas
                </span>
              </div>
              <ChevronRight size={20} className="text-muted" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default UserInvoicesPage;
