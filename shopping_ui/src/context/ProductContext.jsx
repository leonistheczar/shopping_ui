import { createContext, useContext, useState, useEffect } from "react";

const ProductContext = createContext();

export function ProductProvider({children}) {
    const [products, setProducts] = useState([]);
    const [loading, setloading] = useState(true);
    const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch("/api/products");
        if (!res.ok) throw new Error("Failed to fetch data...");
        const data = await res.json();
        setProducts(data);
        console.log(data);
      } catch (error) {
        setError(error.message);
      } finally {
        setloading(false);
      }
    };
    fetchProducts();
  }, []);
  return (
    <ProductContext.Provider value={{products, loading, error}}>
        {children}
    </ProductContext.Provider>
  )
}
// Custom Hook for useContext
export const useProducts = () => {
    return useContext(ProductContext)
}