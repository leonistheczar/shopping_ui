import { useState } from "react";
import { IoMdCart } from "react-icons/io";
import { useCart } from "../context/CartContext";
import ShopCartDropDown from "./ShopCartDropdown";

const ShopCart = () => {
    const { getTotalItems } = useCart();
    const totalQuantity = getTotalItems();
    const [isOpen, setIsOpen] = useState(false);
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
                <ShopCartDropDown setIsOpen={setIsOpen} />
            )}
        </div>
    );
};

export default ShopCart;