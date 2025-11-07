import React, { useState } from "react";
import { useCart } from "../context/CartContext";
import Checkout from "./Checkout";

const Cart = () => {
  const { cart, total, removeFromCart, updateQty } = useCart();
  const [showCheckout, setShowCheckout] = useState(false);

  return (
    <div className="w-full max-w-md mx-auto bg-white rounded-lg p-2">
      <h2 className="text-xl font-semibold mb-3 text-center">Cart</h2>
      {
        cart?.length === 0 && (
          <div className="text-center text-gray-500 mt-10">Cart is Empty</div>
        )
      }
      {cart?.map((item) => (
        <div
          key={item._id}
          className="flex justify-between items-center p-2 border-b"
        >
          <span className="font-medium w-1/4 truncate">{item.name}</span>
          <div className="flex items-center gap-2 w-1/3 justify-center">
            <button
              onClick={() => updateQty(item._id, item.qty - 1)}
              disabled={item.qty <= 1}
              className="bg-gray-200 px-2 py-1 rounded hover:bg-gray-300"
            >
              −
            </button>
            <span>{item.qty}</span>
            <button
              onClick={() => updateQty(item._id, item.qty + 1)}
              className="bg-gray-200 px-2 py-1 rounded hover:bg-gray-300"
            >
              +
            </button>
          </div>
          <span className="w-1/4 text-right">₹{item.price * item.qty}</span>
          <button
            onClick={() => removeFromCart(item._id)}
            className="text-red-500 ml-2 hover:text-red-700"
          >
            X
          </button>
        </div>
      ))}

      <div className="flex justify-between items-center mt-4">
        <h3 className="font-semibold text-lg">Total:</h3>
        <p className="text-lg font-bold">₹{total}</p>
      </div>

      <button
        onClick={() => setShowCheckout(true)}
        className="bg-green-600 hover:bg-green-700 text-white w-full py-2 rounded mt-3 font-medium"
      >
        Proceed to Checkout
      </button>
      {showCheckout && <Checkout onClose={() => setShowCheckout(false)} />}
    </div>
  );
};

export default Cart;
