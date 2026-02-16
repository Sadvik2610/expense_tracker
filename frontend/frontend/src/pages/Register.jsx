import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

export default function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/auth/register", form);
      navigate("/login");
    } catch (err) {
      setError(err.response?.data?.msg || "Registration failed");
    }
  };

  return (
    <div style={styles.page}>
      <form onSubmit={handleSubmit} style={styles.card}>
        <h2 style={styles.title}>Create Account 🚀</h2>
        <p style={styles.subtitle}>Join us in less than a minute</p>

        {error && <p style={styles.error}>{error}</p>}

        <input
          style={styles.input}
          placeholder="Full Name"
          onChange={e => setForm({ ...form, name: e.target.value })}
        />

        <input
          style={styles.input}
          placeholder="Email"
          onChange={e => setForm({ ...form, email: e.target.value })}
        />

        <input
          style={styles.input}
          type="password"
          placeholder="Password"
          onChange={e => setForm({ ...form, password: e.target.value })}
        />

        <button style={styles.button}>Create Account</button>

        <p style={styles.loginText}>
          Already have an account?{" "}
          <Link to="/login" style={styles.loginLink}>
            Login
          </Link>
        </p>
      </form>
    </div>
  );
}

const styles = {
  page: {
    position: "fixed",
    inset: 0,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "1rem",
    background: "linear-gradient(135deg, #43cea2, #185a9d)"
  },
  card: {
    background: "#fff",
    padding: "2rem",
    borderRadius: "16px",
    width: "100%",
    maxWidth: "500px",
    boxShadow: "0 20px 50px rgba(0,0,0,0.3)",
    display: "flex",
    flexDirection: "column",
    gap: "1.1rem"
  },
  title: {
    textAlign: "center",
    fontSize: "clamp(1.4rem, 4vw, 1.8rem)",
    color: "black"
  },
  subtitle: {
    textAlign: "center",
    color: "#666",
    fontSize: "clamp(0.85rem, 3vw, 1rem)"
  },
  input: {
    padding: "12px",
    borderRadius: "10px",
    border: "1px solid #ddd",
    fontSize: "clamp(0.9rem, 3vw, 1rem)"
  },
  button: {
    marginTop: "0.8rem",
    padding: "12px",
    borderRadius: "10px",
    border: "none",
    background: "#43cea2",
    color: "#fff",
    fontSize: "clamp(0.95rem, 3vw, 1.1rem)",
    fontWeight: "bold",
    cursor: "pointer"
  },
  loginText: {
    textAlign: "center",
    marginTop: "0.5rem",
    fontSize: "0.9rem",
    color: "black"
  },
  loginLink: {
    color: "#43cea2",
    textDecoration: "none",
    fontWeight: "bold"
  },
  error: {
    color: "red",
    textAlign: "center",
    fontSize: "0.8rem"
  }
};
