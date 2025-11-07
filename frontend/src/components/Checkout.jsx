import React, { useState } from "react";
import axios from "axios";
import { useCart } from "../context/CartContext";

const Checkout = ({ onClose }) => {
  const { cart, total } = useCart();
  const [loading, setLoading] = useState(false);
  const [receipt, setReceipt] = useState(null);
  const [form, setForm] = useState({ 
    name: "", 
    email: "" 
  });
  const BASE = process.env.REACT_APP_BASE_URL;

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleCheckout = async (e) => {
    if (!form.name || !form.email) {
      alert("Please fill out all fields");
      return;
    }
    setLoading(true);
    try {
      const res = await axios.post(`${BASE}/cart/checkout`, {
        cartItems: cart
      });
      setReceipt(res.data?.data);
    } catch (err) {
      console.error("Checkout error:", err);
      alert("Checkout failed!");
    } finally {
      setLoading(false);
    }
  }

  
  return (
    <>
    <div className="p-4 bg-white rounded-lg mt-2 text-center space-y-4">
      <h2 className="text-lg font-semibold mb-2">Checkout</h2>

      <input
        type="text"
        name="name"
        placeholder="Your Name"
        value={form.name}
        onChange={handleChange}
        className="w-full p-2 border rounded"
      />
      <input
        type="email"
        name="email"
        placeholder="Your Email"
        value={form.email}
        onChange={handleChange}
        className="w-full p-2 border rounded"
      />

      <p className="text-gray-700">Total: ₹{total}</p>

      <button
        onClick={() => handleCheckout()}
        disabled={loading}
        className={`bg-purple-600 hover:bg-purple-700 text-white w-full py-2 rounded ${
          loading ? "opacity-70 cursor-not-allowed" : ""
        }`}
      >
        {loading ? "Processing..." : "Confirm Checkout"}
      </button>
    </div>
    
    {
      receipt && (
        <div className="p-6 border mt-4 bg-gray-50 rounded-lg text-center shadow-md">
          <h2 className="text-2xl font-semibold mb-3 text-green-600">
            Checkout Successful
          </h2>
          <p className="text-lg mb-2 font-medium">Total Paid: ₹{receipt.total}</p>
          <p className="text-gray-600 mb-4">
            Time: {new Date(receipt.timestamp).toLocaleString()}
          </p>
          <p className="text-gray-700 mb-4">Receipt sent to: {form.email}</p>
          <button
            onClick={onClose}
            className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded"
          >
            Close
          </button>
        </div>
      )
    }
    </>
  );
};

export default Checkout;
