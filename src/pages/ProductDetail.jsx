import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getProductById } from "../service/api";
import { useCart } from "../context/CartContext";
import Loading from "../components/Loading";

export default function ProductDetail() {
  const { id } = useParams();
  const { addItem } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchProduct() {
      try {
        setLoading(true);
        setError(null);
        const data = await getProductById(id);
        setProduct(data);
      } catch (err) {
        setError(err.message || "Gagal mengambil detail produk.");
      } finally {
        setLoading(false);
      }
    }

    fetchProduct();
  }, [id]);

  if (loading) return <Loading />;
  if (error)
    return (
      <p
        style={{
          color: "red",
          padding: "2rem 1rem",
          maxWidth: "900px",
          margin: "0 auto",
        }}
      >
        Error: {error}
      </p>
    );
  if (!product)
    return (
      <p style={{ padding: "2rem 1rem", maxWidth: "900px", margin: "0 auto" }}>
        Produk tidak ditemukan.
      </p>
    );

  return (
    <div
      style={{
        maxWidth: "1000px",
        margin: "0 auto",
        padding: "1rem",
      }}
    >
      <Link to="/" style={{ textDecoration: "none", color: "#1B4F72" }}>
        ← Kembali ke katalog
      </Link>

      <div
        style={{
          marginTop: "1rem",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "1.5rem",
          alignItems: "start",
        }}
      >
        <div
          style={{
            border: "1px solid #eee",
            borderRadius: "10px",
            padding: "1rem",
          }}
        >
          <img
            src={product.image}
            alt={product.title}
            style={{ width: "100%", height: "300px", objectFit: "contain" }}
          />
        </div>

        <div>
          <p
            style={{ margin: 0, color: "#7f8c8d", textTransform: "capitalize" }}
          >
            {product.category}
          </p>
          <h2 style={{ margin: "0.4rem 0 0.8rem" }}>{product.title}</h2>
          <p style={{ margin: "0 0 1rem", color: "#666", lineHeight: 1.6 }}>
            {product.description}
          </p>

          <p
            style={{
              fontSize: "1.6rem",
              fontWeight: "bold",
              color: "#E67E22",
              margin: "0 0 1rem",
            }}
          >
            ${product.price.toFixed(2)}
          </p>

          <button
            onClick={() => addItem(product)}
            style={{
              padding: "0.7rem 1.2rem",
              border: "none",
              borderRadius: "6px",
              background: "#27AE60",
              color: "white",
              cursor: "pointer",
              fontSize: "1rem",
              width: "100%",
              maxWidth: "300px",
            }}
          >
            + Tambah ke Keranjang
          </button>
        </div>
      </div>
    </div>
  );
}
