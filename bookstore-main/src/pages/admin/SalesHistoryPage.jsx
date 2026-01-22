import { useState, useEffect } from "react";
import { dummyTransactions, formatCurrency } from "../../services/dataService";
const SalesHistoryPage = () => {
  const [sales, setSales] = useState([]);
  useEffect(() => {
    const localSales = JSON.parse(localStorage.getItem("bookstore_transactions") || "[]");
    setSales([...localSales, ...dummyTransactions]);
  }, []);
  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Sales Transactions</h1>
      <div className="card overflow-hidden" style={{ padding: 0 }}>
        <table className="w-full text-left" style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead style={{ backgroundColor: "#f9fafb", borderBottom: "1px solid var(--border)" }}>
            <tr>
              <th className="p-4 font-medium text-sm text-muted">Transaction ID</th>
              <th className="p-4 font-medium text-sm text-muted">Date</th>
              <th className="p-4 font-medium text-sm text-muted">Customer</th>
              <th className="p-4 font-medium text-sm text-muted">Items</th>
              <th className="p-4 font-medium text-sm text-muted">Total</th>
              <th className="p-4 font-medium text-sm text-muted">Status</th>
            </tr>
          </thead>
          <tbody>
            {sales.map((sale) => (
              <tr key={sale.id} style={{ borderBottom: "1px solid var(--border)" }}>
                <td className="p-4 text-sm font-medium text-primary">{sale.id}</td>
                <td className="p-4 text-sm">{new Date(sale.date).toLocaleDateString()}</td>
                <td className="p-4 text-sm">{sale.user.name || sale.user}</td>
                <td className="p-4 text-sm">
                  {sale.items.length ? sale.items.length : sale.items} items
                </td>
                <td className="p-4 text-sm font-bold">{formatCurrency(sale.total)}</td>
                <td className="p-4 text-sm">
                  <span
                    style={{
                      backgroundColor:
                        sale.status === "Completed" || sale.status === "Paid" ? "#d1fae5" : "#fef3c7",
                      color:
                        sale.status === "Completed" || sale.status === "Paid" ? "#059669" : "#d97706",
                      padding: "0.25rem 0.75rem",
                      borderRadius: "999px",
                      fontSize: "0.75rem",
                      fontWeight: 600,
                    }}>
                    {sale.status || "Paid"}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
export default SalesHistoryPage;
