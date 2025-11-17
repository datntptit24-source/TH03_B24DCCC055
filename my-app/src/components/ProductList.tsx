import ProductCard from "./ProductCard";
import { Product } from "../types/Product";

interface Props {
  products: Product[];
}

export default function ProductList({ products }: Props) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(3, 1fr)",
        gap: "20px",
        marginTop: "20px",
      }}
    >
      {products.map((p) => (
        <ProductCard key={p.id} p={p} />
      ))}
    </div>
  );
}
