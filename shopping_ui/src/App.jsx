import { Routes, Route, Link } from "react-router";
import ShopHeader from "./components/ShoppingHeader";
import ProductsConatiner from "./components/ShopProductsContainer";
import "./index.css";
import { useProducts } from "./context/ProductContext";
const App = () => {
  const { products, error, loading } = useProducts();
return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation Header */}
      <ShopHeader />
      {/* Main Content */}
      <ProductsConatiner products={products} error={error} loading={loading}/>
    </div>
  );
};

export default App;
