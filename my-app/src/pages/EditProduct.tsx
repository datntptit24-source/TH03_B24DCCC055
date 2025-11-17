import { useParams, useNavigate } from "react-router-dom";
import { useProduct } from "../context/ProductContext";
import ProductForm from "../components/ProductForm";

export default function EditProduct() {
  const { id } = useParams();
  const { products, dispatch } = useProduct();
  const navigate = useNavigate();

  const product = products.find((p) => p.id === id);
  if (!product) return <p>Không tìm thấy sản phẩm</p>;

  const handleUpdate = (p: any) => {
    dispatch({ type: "UPDATE_PRODUCT", payload: p });
    navigate("/");
  };

  return <ProductForm initial={product} onSubmit={handleUpdate} />;
}
