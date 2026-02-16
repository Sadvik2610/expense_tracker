import { useState } from "react";
import api from "../utils/api";

export default function TransactionForm({ onAdd }) {
  const [form, setForm] = useState({
    title: "",
    amount: "",
    category: "",
    date: "",
    notes: ""
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await api.post("/transactions", form, {
      headers: { "x-auth-token": localStorage.getItem("token") }
    });
    onAdd();
    setForm({ title:"", amount:"", category:"", date:"", notes:"" });
  };

  return (
    <form onSubmit={handleSubmit} style={styles.form}>
      <h3 style={styles.heading}>Add Expense</h3>

      <input
        style={styles.input}
        placeholder="Title"
        value={form.title}
        onChange={e => setForm({...form, title:e.target.value})}
      />

      <input
        style={styles.input}
        type="number"
        placeholder="Amount"
        value={form.amount}
        onChange={e => setForm({...form, amount:e.target.value})}
      />

      <input
        style={styles.input}
        placeholder="Category"
        value={form.category}
        onChange={e => setForm({...form, category:e.target.value})}
      />

      <input
        style={styles.input}
        type="date"
        value={form.date}
        onChange={e => setForm({...form, date:e.target.value})}
      />

      <input
        style={styles.input}
        placeholder="Notes"
        value={form.notes}
        onChange={e => setForm({...form, notes:e.target.value})}
      />

      <button style={styles.button}>Add Expense</button>
    </form>
  );
}

const styles = {
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "12px"
  },

  heading: {
    marginBottom: "6px",
    fontWeight: "600",
    color: "#111"
  },

  input: {
    padding: "12px 14px",
    borderRadius: "8px",
    border: "1px solid #d1d5db",
    fontSize: "0.95rem",
    outline: "none",
    transition: "0.2s",
    background: "#fff",
    color:"black"
  },

  button: {
    marginTop: "10px",
    padding: "12px",
    borderRadius: "10px",
    border: "none",
    background: "linear-gradient(90deg, #6366f1, #8b5cf6)",
    color: "#fff",
    fontWeight: "600",
    cursor: "pointer",
    fontSize: "1rem",
    boxShadow: "0 6px 15px rgba(99,102,241,0.4)"
  }
};
