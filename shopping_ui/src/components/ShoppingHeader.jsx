import ShopCart from "./ShopCart";

const ShopHeader = () => {
    return ( 
        // Navbar
      <nav className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto p-2 flex justify-between items-center">
          <h1 className="text-4xl font-bold text-blue-600">ShopMate</h1>
          <ShopCart />
        </div>
      </nav>
     );
}
export default ShopHeader;