// src/pages/Cart.jsx
import { useCart } from "../context/CartContext";

export default function Cart() {
  const { items, totalPrice, removeItem, updateQuantity, clearCart } =
    useCart();

  if (items.length === 0) {
    return (
      <div
        style={{
          textAlign: "center",
          padding: "3rem 1rem",
          maxWidth: "800px",
          margin: "0 auto",
        }}
      >
        <h2>Keranjang Kosong</h2>
        <p>Belum ada produk di keranjang Anda.</p>
      </div>
    );
  }

  return (
    <div
      style={{
        padding: "1rem",
        maxWidth: "900px",
        margin: "0 auto",
      }}
    >
      <h2>Keranjang Belanja</h2>
      {items.map((item) => (
        <div
          key={item.id}
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            gap: "0.75rem",
            padding: "1rem",
            borderBottom: "1px solid #eee",
          }}
        >
          <img
            src={item.image}
            alt={item.title}
            style={{
              width: "60px",
              height: "60px",
              objectFit: "contain",
              flexShrink: 0,
            }}
          />
          <div style={{ flex: "1 1 200px", minWidth: "150px" }}>
            <h4 style={{ margin: "0 0 0.25rem", fontSize: "0.95rem" }}>
              {item.title}
            </h4>
            <p style={{ margin: "0 0 0.5rem", color: "#666" }}>
              ${item.price.toFixed(2)}
            </p>
            <div
              style={{
                display: "inline-flex",
                gap: "0.5rem",
                alignItems: "center",
              }}
            >
              <button
                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                style={{
                  width: "36px",
                  height: "36px",
                  border: "1px solid #999",
                  background: "white",
                  color: "#333",
                  borderRadius: "6px",
                  cursor: "pointer",
                  fontSize: "1.3rem",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: "bold",
                }}
              >
                −
              </button>
              <span
                style={{
                  minWidth: "30px",
                  textAlign: "center",
                  fontSize: "1rem",
                  fontWeight: "500",
                }}
              >
                {item.quantity}
              </span>
              <button
                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                style={{
                  width: "36px",
                  height: "36px",
                  border: "1px solid #999",
                  background: "white",
                  color: "#333",
                  borderRadius: "6px",
                  cursor: "pointer",
                  fontSize: "1.3rem",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: "bold",
                }}
              >
                +
              </button>
            </div>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.75rem",
              flexWrap: "wrap",
            }}
          >
            <p style={{ fontWeight: "bold", margin: 0, minWidth: "70px" }}>
              ${(item.price * item.quantity).toFixed(2)}
            </p>
            <button
              onClick={() => removeItem(item.id)}
              style={{
                background: "#e74c3c",
                color: "white",
                border: "none",
                padding: "0.5rem 0.75rem",
                borderRadius: "4px",
                cursor: "pointer",
              }}
            >
              Hapus
            </button>
          </div>
        </div>
      ))}
      <div
        style={{
          marginTop: "1.5rem",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "1rem",
        }}
      >
        <h3 style={{ margin: 0 }}>Total: ${totalPrice.toFixed(2)}</h3>
        <button
          onClick={clearCart}
          style={{
            padding: "0.75rem 2rem",
            background: "#27AE60",
            color: "white",
            border: "none",
            borderRadius: "4px",
            fontSize: "1rem",
            cursor: "pointer",
          }}
        >
          Checkout
        </button>
      </div>
    </div>
  );
}
