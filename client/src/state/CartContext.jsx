import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { useAuth } from "./AuthContext.jsx";

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const { token, http } = useAuth();
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(false);

  async function refresh() {
    if (!token) {
      setCart(null);
      return;
    }
    setLoading(true);
    try {
      const res = await http.get("/api/cart");
      setCart(res.data.cart);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    refresh();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  async function addItem(productId, quantity = 1) {
    const res = await http.post("/api/cart/items", { productId, quantity });
    setCart(res.data.cart);
  }

  async function updateItem(itemId, quantity) {
    const res = await http.patch(`/api/cart/items/${itemId}`, { quantity });
    setCart(res.data.cart);
  }

  async function removeItem(itemId) {
    const res = await http.delete(`/api/cart/items/${itemId}`);
    setCart(res.data.cart);
  }

  const itemCount = (cart?.items || []).reduce((sum, it) => sum + (it.quantity || 0), 0);
  const total = (cart?.items || []).reduce((sum, it) => sum + (it.quantity || 0) * (it.priceAtAdd || 0), 0);

  const value = useMemo(
    () => ({ cart, loading, refresh, addItem, updateItem, removeItem, itemCount, total }),
    [cart, loading, itemCount, total]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}

