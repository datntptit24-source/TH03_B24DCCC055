import { useParams, Link, useNavigate } from "react-router-dom";
import { useProduct } from "../context/ProductContext";

export default function ProductDetail() {
  const { id } = useParams();
  const { products, dispatch } = useProduct();
  const navigate = useNavigate();

  const p = products.find((x) => x.id === id);

  if (!p) return <p>Không tìm thấy sản phẩm</p>;

  const handleDelete = () => {
    if (window.confirm("Bạn có chắc muốn xóa?")) {
      dispatch({ type: "DELETE_PRODUCT", payload: p.id });
      navigate("/");
    }
  };

  return (
    <div>
      <h2>{p.name}</h2>
      <p>Loại: {p.category}</p>
      <p>Giá: {p.price}</p>
      <p>Số lượng: {p.quantity}</p>
      <p>Mô tả: {p.description}</p>

      <Link to={`/edit/${p.id}`}>Chỉnh sửa</Link>
      <button onClick={handleDelete}>Xóa</button>
    </div>
  );
}
