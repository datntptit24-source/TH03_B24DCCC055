import { Link } from "react-router-dom";
import { Product } from "../types/Product";

export default function ProductCard({ p }: { p: Product }) {
  return (
    <div className="card" style={{ border: "1px solid #ccc", padding: "15px", borderRadius: "8px" }}>
      <h3>{p.name}</h3>
      <p>Loại: {p.category}</p>
      <p>Giá: {p.price.toLocaleString()} VND</p>
      <p>Số lượng: {p.quantity}</p>
      <Link to={`/product/${p.id}`} style={{ color: "#2563eb", textDecoration: "underline" }}>
        Xem chi tiết
      </Link>
    </div>
  );
}
