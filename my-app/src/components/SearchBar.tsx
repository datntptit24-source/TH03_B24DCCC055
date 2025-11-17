export default function SearchBar({
  search,
  setSearch,
}: {
  search: string;
  setSearch: (v: string) => void;
}) {
  return (
    <input
      type="text"
      placeholder="Tìm sản phẩm..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
    />
  );
}
