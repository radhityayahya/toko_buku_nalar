import { dummyPurchases, formatCurrency } from "../../services/dataService";
const PurchaseHistoryPage = () => {
  const purchases = dummyPurchases;
  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Purchase Transactions (Stock)</h1>
      <div className="card overflow-hidden" style={{ padding: 0 }}>
        <table className="w-full text-left" style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead style={{ backgroundColor: "#f9fafb", borderBottom: "1px solid var(--border)" }}>
            <tr>
              <th className="p-4 font-medium text-sm text-muted">PO Number</th>
              <th className="p-4 font-medium text-sm text-muted">Date</th>
              <th className="p-4 font-medium text-sm text-muted">Supplier</th>
              <th className="p-4 font-medium text-sm text-muted">Items</th>
              <th className="p-4 font-medium text-sm text-muted">Total Cost</th>
              <th className="p-4 font-medium text-sm text-muted">Status</th>
            </tr>
          </thead>
          <tbody>
            {purchases.map((po) => (
              <tr key={po.id} style={{ borderBottom: "1px solid var(--border)" }}>
                <td className="p-4 text-sm font-medium">{po.id}</td>
                <td className="p-4 text-sm">{new Date(po.date).toLocaleDateString()}</td>
                <td className="p-4 text-sm">{po.supplier}</td>
                <td className="p-4 text-sm">{po.items}</td>
                <td className="p-4 text-sm font-bold">{formatCurrency(po.total)}</td>
                <td className="p-4 text-sm">
                  <span
                    style={{
                      backgroundColor: po.status === "Received" ? "#d1fae5" : "#fef3c7",
                      color: po.status === "Received" ? "#059669" : "#d97706",
                      padding: "0.25rem 0.75rem",
                      borderRadius: "999px",
                      fontSize: "0.75rem",
                      fontWeight: 600,
                    }}>
                    {po.status}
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
export default PurchaseHistoryPage;
