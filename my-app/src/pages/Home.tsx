import { useState, useEffect } from "react";
import { useProduct } from "../context/ProductContext";
import ProductList from "../components/ProductList";
import SearchBar from "../components/SearchBar";
import Filter from "../components/Filter";

export default function Home() {
  const { products } = useProduct();

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [min, setMin] = useState("");
  const [max, setMax] = useState("");
  const [page, setPage] = useState(1);

  const perPage = 6;

  // Lọc sản phẩm
  const filtered = products
    .filter((p) => p.name.toLowerCase().includes(search.toLowerCase()))
    .filter((p) => (category ? p.category === category : true))
    .filter((p) => (min ? p.price >= Number(min) : true))
    .filter((p) => (max ? p.price <= Number(max) : true));

  const totalPages = Math.ceil(filtered.length / perPage);

  useEffect(() => {
    if (page > totalPages) setPage(1);
  }, [filtered, totalPages, page]);

  const pageProducts = filtered.slice((page - 1) * perPage, page * perPage);

  const handlePrev = () => setPage((prev) => Math.max(prev - 1, 1));
  const handleNext = () => setPage((prev) => Math.min(prev + 1, totalPages));

  return (
    <div style={{ padding: "20px" }}>
      <h2>Danh sách sản phẩm</h2>
      <p>Tổng số sản phẩm: {filtered.length}</p>

      <SearchBar search={search} setSearch={setSearch} />
      <Filter category={category} setCategory={setCategory} min={min} max={max} setMin={setMin} setMax={setMax} />

      <ProductList products={pageProducts} />

      {totalPages > 1 && (
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: "5px",
            marginTop: "20px",
            flexWrap: "wrap",
          }}
        >
          <button onClick={handlePrev} disabled={page === 1}>
            Previous
          </button>

          {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
            <button
              key={num}
              onClick={() => setPage(num)}
              style={{
                backgroundColor: num === page ? "#f59e0b" : "#2563eb",
                color: "white",
                border: "none",
                padding: "6px 12px",
                borderRadius: "5px",
                cursor: "pointer",
              }}
            >
              {num}
            </button>
          ))}

          <button onClick={handleNext} disabled={page === totalPages}>
            Next
          </button>
        </div>
      )}

      <p style={{ textAlign: "center", marginTop: "10px" }}>
        Trang {page} / {totalPages}
      </p>
    </div>
  );
}
