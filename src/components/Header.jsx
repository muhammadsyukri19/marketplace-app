// src/components/Header.jsx
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Header() {
  const { totalItems } = useCart();
  return (
    <header
      style={{
        background: "#1B4F72",
        color: "white",
        padding: "1rem",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "0.5rem",
        }}
      >
        <Link to="/" style={{ color: "white", textDecoration: "none" }}>
          <h1 style={{ margin: 0, fontSize: "1.3rem" }}>CBSE Store</h1>
        </Link>
        <nav style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
          <Link to="/" style={{ color: "white", textDecoration: "none" }}>
            Home
          </Link>
          <Link to="/cart" style={{ color: "white", textDecoration: "none" }}>
            Cart ({totalItems})
          </Link>
        </nav>
      </div>
    </header>
  );
}
