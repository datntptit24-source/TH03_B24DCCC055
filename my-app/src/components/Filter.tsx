export default function Filter({
  category,
  setCategory,
  min,
  max,
  setMin,
  setMax,

}: any) {
  return (
    <div>
      <select value={category} onChange={(e) => setCategory(e.target.value)}>
        <option value="">Tất cả</option>
        <option value="Điện tử">Điện tử</option>
        <option value="Quần áo">Quần áo</option>
        <option value="Đồ ăn">Đồ ăn</option>
        <option value="Sách">Sách</option>
        <option value="Khác">....</option>
      </select>

      <div>
        <input
          type="number"
          placeholder="Giá min"
          value={min}
          min={0}
          onChange={(e) => setMin(e.target.value)}
        />
        <input
          type="number"
          placeholder="Giá max"
          value={max}
          min={0}
          onChange={(e) => setMax(e.target.value)}
        />
      </div>


    </div>
  );
}
