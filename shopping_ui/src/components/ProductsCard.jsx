import { IoMdCart } from 'react-icons/io';
import { useProducts } from '../context/ProductContext';
import { useCart } from '../context/CartContext';
const ProductsCard = () => {
  const { products } = useProducts();
  const { addToCart } = useCart();
    return (
        <> 
        {products.map((product) => (
              <a
                key={product.id}
                className="group relative flex flex-col bg-white rounded-xl overflow-hidden border border-gray-200 shadow-sm transition-all duration-300 hover:shadow-xl hover:-translate-y-1 hover:border-blue-400"
              >
                {/* Product Image */}
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                    className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-110"
                  />
                </div>

                {/* Product Details */}
                <div className="p-5 flex flex-col gap-3 grow">
                  <div className="font-medium text-gray-700 flex items-center text-center">
                      <p>⭐</p><p className="font-xl">{product.rating}</p>
                    </div>
                  <p className="text-sm text-gray-600 line-clamp-2">
                    {product.description}
                  </p>
                  <h3 className="text-2xl font-semibold text-gray-900 line-clamp-2">
                    {product.name}
                  </h3>
                  <p className="text-xl font-bold text-blue-600 mt-auto">
                    ${product.price}
                  </p>
                </div>

                {/* Add to Cart Button */}
                <button 
                  type='button'
                  onClick={() => addToCart(product)}
                  className="absolute bottom-0 left-0 w-full bg-blue-600 text-white font-semibold py-3.5 opacity-0 translate-y-full group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 hover:bg-blue-700 active:bg-blue-800 flex items-center justify-center gap-2 hover:cursor-pointer"
                  aria-label={`Add ${product.name} to cart`}
                >
                  <IoMdCart className="text-2xl transition-transform hover:-translate-y-0.5" />
                  <span>Add to Cart</span>
                </button>
              </a>
            ))}
        </>
     );
}
 
export default ProductsCard;