import { useEffect, useState, useContext } from "react";
import api from "../utils/api";
import TransactionForm from "../components/TransactionForm";
import TransactionList from "../components/TransactionList";
import { AuthContext } from "../context/AuthContext";
import "../app.css";

export default function Dashboard() {
  const [txs, setTxs] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [showForm, setShowForm] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { logout } = useContext(AuthContext);

  const fetchTx = async () => {
    const res = await api.get("/transactions", {
      headers: { "x-auth-token": localStorage.getItem("token") }
    });
    setTxs(res.data);
  };

  useEffect(() => { fetchTx(); }, []);

  const total = txs.reduce((sum, t) => sum + Number(t.amount), 0);
  const categories = ["all", ...new Set(txs.map(t => t.category))];

  const filtered = txs.filter(t => {
    const matchesTitle = t.title.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category === "all" || t.category === category;
    return matchesTitle && matchesCategory;
  });

  const byCategory = {};
  txs.forEach(t => {
    byCategory[t.category] = (byCategory[t.category] || 0) + Number(t.amount);
  });

  return (
    <div style={styles.app}>
      <header style={styles.nav}>
        <h2 style={styles.logo}>Bellcorp Expense Tracker</h2>

        {/* Only mobile menu button */}
        <button className="menuBtn" onClick={() => setMenuOpen(!menuOpen)}>
          ☰
        </button>

        <div className={`navActions ${menuOpen ? "mobileOpen" : ""}`}>
          <button
            style={styles.addBtn}
            onClick={() => {
              setShowForm(true);
              setMenuOpen(false);
            }}
          >
            + Add Expense
          </button>
          <button onClick={logout} style={styles.logout}>
            Logout
          </button>
        </div>
      </header>


      <main style={styles.main}>
        <div style={styles.filterRow}>
          <input
            style={styles.search}
            placeholder="Search transactions..."
            onChange={e => setSearch(e.target.value)}
          />

          <select
            style={styles.select}
            value={category}
            onChange={e => setCategory(e.target.value)}
          >
            {categories.map(cat => (
              <option key={cat} value={cat}>
                {cat.toUpperCase()}
              </option>
            ))}
          </select>
        </div>

        <section className="topRow" style={styles.topRow}>
          <div style={styles.totalBox}>
            <p>Total Balance</p>
            <h1>₹{total.toLocaleString()}</h1>
          </div>

          <div style={styles.categoryCard}>
            <h3 style={styles.catTitle}>Category Breakdown</h3>
            {Object.entries(byCategory).map(([cat, amt]) => {
              const percent = (amt / total) * 100;
              return (
                <div key={cat} style={styles.catItem}>
                  <div style={styles.catHeader}>
                    <span>{cat}</span>
                    <strong>₹{amt.toFixed(2)}</strong>
                  </div>
                  <div style={styles.progressTrack}>
                    <div
                      style={{
                        ...styles.progressFill,
                        width: `${percent}%`
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section style={styles.bottomRow}>
          <h3>All Transactions</h3>
          <TransactionList data={filtered} refresh={fetchTx} />
        </section>
      </main>

      {showForm && (
        <div style={styles.overlay}>
          <div style={styles.modal}>
            <button
              style={styles.closeBtn}
              onClick={() => setShowForm(false)}
            >
              ✕
            </button>
            <TransactionForm
              onAdd={() => {
                fetchTx();
                setShowForm(false);
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
}



const styles = {
  app: {
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    background: "linear-gradient(180deg, #eef2ff, #f9fafb)",
    color: "#111",
    overflowX: "hidden"   // SAFETY LOCK
  },

  nav: {
    height: "64px",
    background: "linear-gradient(90deg, #6366f1, #8b5cf6)",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "0 2rem",
    position: "sticky",
    top: 0,
    zIndex: 10,
    boxSizing: "border-box"
  },

  logo: { color: "#fff" },

  logout: {
    background: "red",
    border: "none",
    padding: "8px 16px",
    borderRadius: "8px",
    cursor: "pointer"
  },

  main: {
    flex: 1,
    padding: "2rem",
    display: "flex",
    flexDirection: "column",
    gap: "2rem",
    width: "100%",
    boxSizing: "border-box"   // KEY FIX
  },

  filterRow: {
    display: "flex",
    gap: "1rem",
    justifyContent: "center",
    flexWrap: "wrap",        // MOBILE SAFE
    boxSizing: "border-box"
  },

search: {
  width: "100%",
  maxWidth: "420px",
  padding: "12px 20px",        // Slightly tighter vertical padding
  borderRadius: "12px",        // Matching the "soft square" look
  border: "1px solid #e5e7eb", // Softer border color
  backgroundColor: "#ffffff",
  fontSize: "16px",            // Prevents iOS auto-zoom on focus
  color: "#1f2937",
  outline: "none",             // Handled by transition/boxShadow
  transition: "all 0.2s ease-in-out",
  boxSizing: "border-box",
  boxShadow: "0 1px 2px rgba(0, 0, 0, 0.05)" // Very subtle depth
},
select: {
  padding: "10px 16px",
  borderRadius: "8px",           // More modern "soft square" than a pill shape
  border: "1px solid #e5e7eb",   // Lighter, softer border color
  background: "#f9fafb",         // Very slight off-white for depth
  color: "#111827",              // Richer, softer black
  fontSize: "14px",
  appearance: "none",            // Removes default browser arrow
  cursor: "pointer",
  transition: "all 0.2s ease",   // Smooth hover/focus states
  outline: "none",
  boxSizing: "border-box",
  minWidth: "160px"
},

  topRow: {
    width: "100%",
    maxWidth: "1000px",
    margin: "0 auto",
    display: "grid",
    gridTemplateColumns: "2fr 1fr",
    gap: "2rem",
    boxSizing: "border-box"
  },

  middleRow: {
    width: "100%",
    maxWidth: "1000px",
    margin: "0 auto",
    boxSizing: "border-box"
  },

  bottomRow: {
    width: "100%",
    maxWidth: "1000px",
    margin: "0 auto",
    background: "#fff",
    borderRadius: "16px",
    padding: "1.5rem",
    boxSizing: "border-box"
  },

  totalBox: {
    background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
    borderRadius: "16px",
    padding: "2rem",
    color: "#fff",
    boxSizing: "border-box"
  },

  categoryBox: {
    background: "#fff",
    borderRadius: "16px",
    padding: "1.5rem",
    boxSizing: "border-box"
  },

  formBox: {
    width: "100%",
    background: "#fff",
    borderRadius: "16px",
    padding: "1.5rem",
    boxSizing: "border-box"
  },

  catRow: {
    display: "flex",
    justifyContent: "space-between",
    padding: "6px 0"
  },
  addBtn: {
    marginRight: "1rem",
    background: "#22c55e",
    color: "#fff",
    border: "none",
    padding: "8px 16px",
    borderRadius: "8px",
    cursor: "pointer"
  },

  overlay: {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: "rgba(0,0,0,0.4)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 1000
  },

  modal: {
    background: "#fff",
    borderRadius: "16px",
    padding: "2rem",
    width: "90%",
    maxWidth: "400px",
    position: "relative"
  },

  closeBtn: {
    position: "absolute",
    top: "10px",
    right: "14px",
    border: "none",
    background: "red",
    fontSize: "20px",
    cursor: "pointer"
  },
  categoryCard: {
    background: "#fff",
    borderRadius: "16px",
    padding: "1.5rem",
    boxShadow: "0 8px 20px rgba(0,0,0,0.05)"
  },

  catTitle: {
    marginBottom: "1rem",
    fontWeight: "600"
  },

  catItem: {
    marginBottom: "1rem"
  },

  catHeader: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "6px",
    fontSize: "0.95rem"
  },

  progressTrack: {
    width: "100%",
    height: "8px",
    background: "#edf2f7",
    borderRadius: "999px",
    overflow: "hidden"
  },

  progressFill: {
    height: "100%",
    background: "linear-gradient(90deg, #3b82f6, #2563eb)",
    borderRadius: "999px",
    transition: "0.4s"
  }
};

