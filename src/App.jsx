import { Routes, Route, Navigate } from "react-router-dom";
import ProductList from "./ProductList";
import ProductDetail from "./ProductDetail";
import CheckoutPage from "./CheckoutPage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/products" />} />

      <Route path="/products" element={<ProductList />} />
      <Route path="/products/:id" element={<ProductDetail />} />
      <Route path="/checkout" element={<CheckoutPage />} />
    </Routes>
  );
}

export default App;
