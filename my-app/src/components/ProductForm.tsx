import { useState } from "react";
import { Product } from "../types/Product";

export default function ProductForm({
  initial,
  onSubmit,
}: {
  initial: Product;
  onSubmit: (p: Product) => void;
}) {
  const [form, setForm] = useState<Product>(initial);

  const handleChange = (key: keyof Product, value: any) => {
    setForm({ ...form, [key]: value });
  };

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit(form);
      }}
    >
      <input
        placeholder="Tên sản phẩm"
        value={form.name}
        onChange={(e) => handleChange("name", e.target.value)}
        required
      />

      <select
        value={form.category}
        onChange={(e) => handleChange("category", e.target.value)}
      >
        <option value="Điện tử">Điện tử</option>
        <option value="Quần áo">Quần áo</option>
        <option value="Đồ ăn">Đồ ăn</option>
        <option value="Sách">Sách</option>
        <option value="Khác">Khác</option>
      </select>

      <input
        min={0}
        type="number"
        placeholder="Giá"
        value={form.price}
        onChange={(e) => handleChange("price", Number(e.target.value))}
      />

      <input
        type="number"
        min={0}
        placeholder="Số lượng"
        value={form.quantity}
        onChange={(e) => handleChange("quantity", Number(e.target.value))}
      />

      <textarea
        placeholder="Mô tả"
        value={form.description}
        onChange={(e) => handleChange("description", e.target.value)}
      />

      <button type="submit">Lưu</button>
    </form>
  );
}
