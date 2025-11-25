import ProductsCard from "./ProductsCard";
import { useProducts } from "../context/ProductContext"; 
const ProductsConatiner = () => {
  const {loading, error, products} = useProducts();
    return ( 
        <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            🛒 Product Catalog
          </h2>
          <p className="text-gray-600">Discover our curated collection</p>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="flex justify-center items-center py-20">
            <div className="text-lg text-gray-600">Loading products...</div>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
            <p className="text-red-800 flex items-center gap-2">
              <span>❌</span>
              <span>{error}</span>
            </p>
          </div>
        )}

        {/* Products Grid */}
        {!loading && !error && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            <ProductsCard products={products}/>
          </div>
        )}
      </main>
     );
}
 
export default ProductsConatiner;