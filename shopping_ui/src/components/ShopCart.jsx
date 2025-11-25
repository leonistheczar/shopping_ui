import { useState } from "react";
import { IoMdCart } from "react-icons/io";
import { FaRegTrashAlt } from "react-icons/fa";
import { useCart } from "../context/CartContext";

const ShopCart = () => {
    const { 
        cart, 
        getUniqueItemCount, 
        getTotalItems,
        deleteItem, 
        clearCart, 
        getTotalPrice, 
        getCartTotal 
    } = useCart();
    
    const [isOpen, setIsOpen] = useState(false);
    
    const uniqueProducts = getUniqueItemCount();
    const totalQuantity = getTotalItems();

    return (
        <div className="relative">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="relative text-3xl transition-all duration-200 hover:-translate-y-0.5 hover:text-gray-700 hover:cursor-pointer focus:outline-none"
                aria-label={`Shopping cart with ${totalQuantity} items`}
            >
                <IoMdCart />
                {totalQuantity > 0 && (
                    <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs font-semibold text-white shadow-md">
                        {totalQuantity > 99 ? "99+" : totalQuantity}
                    </span>
                )}
            </button>

            {/* Cart Panel */}
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <div 
                        className="fixed inset-0 z-40 bg-black opacity-40" 
                        onClick={() => setIsOpen(false)}
                    />
                    
                    {/* Cart Side Panel */}
                    <div className="fixed right-0 top-0 z-50 h-full w-full max-w-2xl bg-white shadow-2xl overflow-y-auto">
                        {/* Header */}
                        <div className="sticky top-0 bg-white border-b border-gray-200 p-6 z-10">
                            <div className="flex items-center justify-between mb-2">
                                <h3 className="text-2xl font-bold text-gray-800">Shopping Cart</h3>
                                <button
                                    onClick={() => setIsOpen(false)}
                                    className="text-gray-500 hover:cursor-pointer hover:text-gray-700 text-3xl leading-none"
                                    aria-label="Close cart"
                                >
                                    ×
                                </button>
                            </div>
                            <div className="flex items-center justify-between">
                                <p className="text-sm text-gray-600">
                                    {uniqueProducts} {uniqueProducts === 1 ? 'product' : 'products'} ({totalQuantity} total items)
                                </p>
                                {cart.length > 0 && (
                                    <button
                                        onClick={clearCart}
                                        className="text-sm text-red-600 hover:text-red-700 hover:cursor-pointer font-medium hover:underline"
                                    >
                                        Clear all
                                    </button>
                                )}
                            </div>
                        </div>

                        {/* Cart Content */}
                        <div className="p-6">
                            {cart.length === 0 ? (
                                <div className="flex flex-col items-center justify-center py-16 text-gray-500">
                                    <IoMdCart className="text-6xl mb-4 text-gray-300" />
                                    <p className="text-lg font-medium">Your cart is empty</p>
                                    <p className="text-sm mt-2">Add some products to get started</p>
                                </div>
                            ) : (
                                <>
                                    {/* Products Table */}
                                    <div className="overflow-x-auto">
                                        <table className="min-w-full border border-gray-200 divide-y divide-gray-200 rounded-lg">
                                            <thead className="bg-gray-50">
                                                <tr>
                                                    <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                                                        Product
                                                    </th>
                                                    <th className="px-4 py-3 text-center text-xs font-semibold text-gray-700 uppercase tracking-wider">
                                                        Quantity
                                                    </th>
                                                    <th className="px-4 py-3 text-right text-xs font-semibold text-gray-700 uppercase tracking-wider">
                                                        Price
                                                    </th>
                                                    <th className="px-4 py-3 text-right text-xs font-semibold text-gray-700 uppercase tracking-wider">
                                                        Subtotal
                                                    </th>
                                                    <th className="px-4 py-3 text-center text-xs font-semibold text-gray-700 uppercase tracking-wider">
                                                        Action
                                                    </th>
                                                </tr>
                                            </thead>
                                            <tbody className="bg-white divide-y divide-gray-200">
                                                {cart.map((item) => (
                                                    <tr key={item.id} className="hover:bg-gray-50 transition-colors">
                                                        <td className="px-4 py-4">
                                                            <div className="flex items-center gap-3">
                                                                <img 
                                                                    src={item.image} 
                                                                    alt={item.name} 
                                                                    className="h-16 w-16 object-cover rounded border border-gray-200" 
                                                                />
                                                                <span className="font-medium text-gray-800">
                                                                    {item.name}
                                                                </span>
                                                            </div>
                                                        </td>
                                                        <td className="px-4 py-4 text-center">
                                                            <span className="inline-flex items-center justify-center bg-gray-100 rounded-full px-3 py-1 text-sm font-semibold">
                                                                {item.qty}
                                                            </span>
                                                        </td>
                                                        <td className="px-4 py-4 text-right font-medium text-gray-700">
                                                            ${item.price.toFixed(2)}
                                                        </td>
                                                        <td className="px-4 py-4 text-right font-semibold text-gray-900">
                                                            ${getTotalPrice(item)}
                                                        </td>
                                                        <td className="px-4 py-4 text-center">
                                                            <button
                                                                onClick={() => deleteItem(item)}
                                                                className="text-red-600 hover:text-red-700 hover:cursor-pointer transition-all hover:-translate-y-0.5"
                                                                aria-label={`Remove ${item.name}`}
                                                            >
                                                                <FaRegTrashAlt size={18} />
                                                            </button>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>

                                    {/* Cart Summary */}
                                    <div className="mt-6 border-t border-gray-200 pt-6">
                                        <div className="space-y-2">
                                            <div className="flex justify-between text-base text-gray-600">
                                                <span>Subtotal</span>
                                                <span>${getCartTotal().toFixed(2)}</span>
                                            </div>
                                            <div className="flex justify-between text-base text-gray-600">
                                                <span>Tax (10%)</span>
                                                <span>${(getCartTotal() * 0.1).toFixed(2)}</span>
                                            </div>
                                            <div className="flex justify-between text-xl font-bold text-gray-900 pt-2 border-t border-gray-200">
                                                <span>Total</span>
                                                <span>${(getCartTotal() * 1.1).toFixed(2)}</span>
                                            </div>
                                        </div>

                                        <button className="w-full mt-6 bg-blue-600 hover:bg-blue-700 hover:cursor-pointer text-white font-semibold py-3 px-6 rounded-lg transition-colors shadow-md hover:shadow-lg">
                                            Proceed to Checkout
                                        </button>
                                    </div>
                                </>
                            )}
                        </div>
                    </div>
                </>
            )}
        </div>
    );
};

export default ShopCart;