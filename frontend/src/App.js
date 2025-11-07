import React from "react";
import { CartProvider } from "./context/CartContext";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";

export default function App() {
  return (
    <CartProvider>
      <div className="p-6 min-h-screen bg-gray-50">
        <h1 className="text-3xl font-bold mb-6 text-center text-blue-700">
          VibeCommerce
        </h1>
        <div className="flex flex-col md:flex-row gap-6">
          <div className="flex-1">
            <ProductList />
          </div>
          <div className="md:w-1/3 w-full border-l pl-4">
            <Cart />
          </div>
        </div>
      </div>
    </CartProvider>
  );
}
