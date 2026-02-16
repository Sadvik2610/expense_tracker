import api from "../utils/api";
import "../app.css";   // make sure this is imported

export default function TransactionList({ data, refresh }) {
  const deleteTx = async (id) => {
    await api.delete(`/transactions/${id}`, {
      headers: { "x-auth-token": localStorage.getItem("token") }
    });
    refresh();
  };

  return (
    <div style={styles.wrapper}>
      {/* Desktop Header */}
      <div className="headerRow desktopOnly">
        <span>TRANSACTION</span>
        <span>CATEGORY</span>
        <span>DATE</span>
        <span>AMOUNT</span>
        <span>ACTIONS</span>
      </div>

      {data.length === 0 && (
        <p style={styles.empty}>No transactions found.</p>
      )}

      {data.map(tx => (
        <div key={tx._id} style={styles.row} className="row">
          <div>
            <strong>{tx.title}</strong>
            <div style={styles.sub}>{tx.notes || "—"}</div>
          </div>

          <span style={styles.badge}>{tx.category}</span>

          <span style={styles.date}>
            {new Date(tx.date).toLocaleDateString()}
          </span>

          <span style={styles.amount}>₹{tx.amount}</span>

          <button
            style={styles.delete}
            onClick={() => deleteTx(tx._id)}
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

const styles = {
  wrapper: {
    width: "100%",
    display: "flex",
    flexDirection: "column",
    borderRadius: "14px",
    overflow: "hidden",
    border: "1px solid #e5e7eb"
  },

  headerRow: {
    display: "grid",
    gridTemplateColumns: "2fr 1fr 1fr 1fr 1fr",
    padding: "14px 18px",
    background: "#f9fafb",
    fontSize: "0.75rem",
    fontWeight: "600",
    color: "#64748b",
    letterSpacing: "0.05em"
  },

  row: {
    display: "grid",
    gridTemplateColumns: "2fr 1fr 1fr 1fr 1fr",
    padding: "16px 18px",
    alignItems: "center",
    borderTop: "1px solid #f1f5f9",
    background: "#fff"
  },

  sub: {
    fontSize: "0.8rem",
    color: "#94a3b8",
    marginTop: "2px"
  },

  badge: {
    background: "#f1f5f9",
    color: "#475569",
    padding: "4px 10px",
    borderRadius: "999px",
    fontSize: "0.75rem",
    fontWeight: "600",
    width: "fit-content"
  },

  date: {
    color: "#475569",
    fontSize: "0.9rem"
  },

  amount: {
    fontWeight: "700",
    color: "#111827"
  },

  delete: {
    background: "transparent",
    border: "1px solid #ef4444",
    color: "#ef4444",
    padding: "6px 12px",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "0.8rem",
    fontWeight: "600"
  },

  empty: {
    padding: "20px",
    textAlign: "center",
    color: "#94a3b8",
    fontStyle: "italic"
  }
};
