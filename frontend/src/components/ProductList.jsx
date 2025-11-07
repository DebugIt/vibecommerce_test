import React from "react";
import { useCart } from "../context/CartContext";

const ProductList = () => {

  const { products, loading, addToCart, fetchCart } = useCart();

  return (
    <div className="p-4">
      <h2 className="text-2xl font-semibold mb-4 text-center">
        Available Products
      </h2>

      {loading ? (
        <p className="text-center text-gray-500">Loading...</p>
      ) : products.length === 0 ? (
        <p className="text-center text-gray-500">No products found</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {products.map((p) => (
            <div
              key={p._id}
              className="border rounded-lg p-4 text-center shadow hover:shadow-lg transition"
            >
              <img
                src={p.image}
                alt={p.name}
                className="w-32 h-32 mx-auto object-contain mb-2"
              />
              <h3 className="font-medium text-lg">{p.name}</h3>
              <p className="text-gray-700 mb-2">₹{p.price}</p>
              <button
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded"
                onClick={() => {addToCart(p); fetchCart()}}
              >
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProductList;
