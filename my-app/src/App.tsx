import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import ProductDetail from "./pages/ProductDetail";
import AddProduct from "./pages/AddProduct";
import EditProduct from "./pages/EditProduct";
import { ProductProvider } from "./context/ProductContext";
import './App.css';

function App() {
  return (
    <ProductProvider>
      <BrowserRouter>
        <nav>
          <Link to="/">Trang chủ</Link>
          <Link to="/add">Thêm sản phẩm</Link>
        </nav>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/add" element={<AddProduct />} />
          <Route path="/edit/:id" element={<EditProduct />} />
        </Routes>
      </BrowserRouter>
    </ProductProvider>
  );
}

export default App;
