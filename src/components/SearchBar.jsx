import { useMemo } from "react";

export default function SearchBar({
  value,
  onChange,
  totalProducts,
  shownProducts,
}) {
  const resultText = useMemo(() => {
    if (!value.trim()) {
      return `Menampilkan ${shownProducts} dari ${totalProducts} produk`;
    }

    return `Hasil pencarian: ${shownProducts} produk`;
  }, [value, shownProducts, totalProducts]);

  return (
    <div style={{ marginBottom: "1rem" }}>
      <input
        type="text"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Cari nama produk..."
        style={{
          width: "100%",
          maxWidth: "420px",
          padding: "0.7rem 0.9rem",
          borderRadius: "8px",
          border: "1px solid #ccc",
          outline: "none",
          fontSize: "0.95rem",
        }}
      />
      <p style={{ margin: "0.5rem 0 0", color: "#666", fontSize: "0.9rem" }}>
        {resultText}
      </p>
    </div>
  );
}
