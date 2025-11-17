import { useNavigate } from "react-router-dom";
import { useProduct } from "../context/ProductContext";
import ProductForm from "../components/ProductForm";

export default function AddProduct() {
  const { dispatch } = useProduct();
  const navigate = useNavigate();

  const handleAdd = (p: any) => {
    dispatch({
      type: "ADD_PRODUCT",
      payload: { ...p, id: Date.now().toString() },
    });
    navigate("/");
  };

  return (
    <ProductForm
      initial={{
        id: "",
        name: "",
        category: "Điện tử",
        price: 0,
        quantity: 0,
        description: "",
      }}
      onSubmit={handleAdd}
    />
  );
}
