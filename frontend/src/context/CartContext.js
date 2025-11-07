import React, { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [products, setProducts] = useState([])
  const [cart, setCart] = useState([])
  const [total, setTotal] = useState(0)
  const [loading, setLoading] = useState(false)
  const BASE = process.env.REACT_APP_BASE_URL
  
  const fetchProducts = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`${BASE}/products/get/products`)
      setProducts(res.data?.data?.data || [])
    } 
    catch (err) {
      console.error("Error fetching products:", err)
    } finally {
      setLoading(false)
    }
  }

  const fetchCart = async () => {
    try {
      const res = await axios.get(`${BASE}/cart/get/cart`)
      if (res) {
        const { items, total } = res.data.data;
        const formatted = items.map((i) => ({
          _id: i._id,
          name: i.name,
          price: i.price,
          qty: i.qty,
        }));
        console.log("formatted: ", res?.data?.data?.items)
        setCart(formatted)
        setTotal(total)
      }
    } catch (err) {
      console.error("Error fetching cart:", err)
    }
  };

  const addToCart = async (product) => {
    try {
      await axios.post(`${BASE}/cart/add/product`, {
        productId: product._id,
        qty: 1,
      })
      fetchCart()
    } catch (err) {
      console.error("Error adding to cart:", err)
    }
  };

  
  const removeFromCart = async (id) => {
    try {
      await axios.delete(`${BASE}/cart/remove/product/${id}`);
      fetchCart()
    } catch (err) {
      console.error("Error removing item:", err)
    }
  };

  const updateQty = async (id, newQty) => {
    if (newQty < 1) {
      await removeFromCart(id)
      return;
    }
    setCart((prev) =>
      prev.map((x) => (x._id === id ? { ...x, qty: newQty } : x))
    );
  };

  useEffect(() => {
    fetchProducts()
    fetchCart()
  }, []);

  useEffect(() => {
    const totalValue = cart.reduce((sum, item) => sum + item.price * item.qty, 0)
    setTotal(totalValue)
  }, [cart])

  return (
    <CartContext.Provider
      value={{
        products, cart,
        total, loading,
        addToCart, removeFromCart,
        updateQty, fetchCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext)