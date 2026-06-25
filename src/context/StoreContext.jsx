import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { products } from "../data/products";

const StoreContext = createContext(null);

const read = (key, fallback) => {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
};

export function StoreProvider({ children }) {
  const [cart, setCart] = useState(() => read("aurevia-cart", []));
  const [wishlist, setWishlist] = useState(() => read("aurevia-wishlist", []));
  const [recent, setRecent] = useState(() => read("aurevia-recent", []));
  const [orders, setOrders] = useState(() => read("aurevia-orders", []));
  const [dark, setDark] = useState(() => read("aurevia-dark", false));
  const [toast, setToast] = useState(null);

  useEffect(() => localStorage.setItem("aurevia-cart", JSON.stringify(cart)), [cart]);
  useEffect(() => localStorage.setItem("aurevia-wishlist", JSON.stringify(wishlist)), [wishlist]);
  useEffect(() => localStorage.setItem("aurevia-recent", JSON.stringify(recent)), [recent]);
  useEffect(() => localStorage.setItem("aurevia-orders", JSON.stringify(orders)), [orders]);
  useEffect(() => {
    localStorage.setItem("aurevia-dark", JSON.stringify(dark));
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  const notify = (message) => {
    setToast(message);
    window.clearTimeout(window.aureviaToast);
    window.aureviaToast = window.setTimeout(() => setToast(null), 2400);
  };

  const addToCart = (product, quantity = 1) => {
    setCart((items) => {
      const exists = items.find((item) => item.id === product.id);
      if (exists) return items.map((item) => item.id === product.id ? { ...item, quantity: Math.min(item.quantity + quantity, product.stock) } : item);
      return [...items, { id: product.id, quantity }];
    });
    notify(`${product.title} added to cart`);
  };

  const removeFromCart = (id) => setCart((items) => items.filter((item) => item.id !== id));
  const updateQuantity = (id, quantity) => setCart((items) => items.map((item) => item.id === id ? { ...item, quantity: Math.max(1, quantity) } : item));
  const clearCart = () => setCart([]);
  const toggleWishlist = (product) => {
    setWishlist((items) => items.includes(product.id) ? items.filter((id) => id !== product.id) : [...items, product.id]);
    notify(wishlist.includes(product.id) ? "Removed from wishlist" : "Saved to wishlist");
  };
  const moveToCart = (product) => {
    addToCart(product);
    setWishlist((items) => items.filter((id) => id !== product.id));
  };
  const viewProduct = (id) => setRecent((items) => [id, ...items.filter((item) => item !== id)].slice(0, 6));
  const placeOrder = (details) => {
    const order = { id: `AV-${Date.now().toString().slice(-6)}`, date: new Date().toISOString(), items: cart, total: totals.total, details };
    setOrders((items) => [order, ...items]);
    clearCart();
    return order;
  };

  const cartItems = cart.map((item) => ({ ...products.find((product) => product.id === item.id), quantity: item.quantity })).filter(Boolean);
  const wishlistItems = wishlist.map((id) => products.find((product) => product.id === id)).filter(Boolean);
  const recentlyViewed = recent.map((id) => products.find((product) => product.id === id)).filter(Boolean);
  const totals = useMemo(() => {
    const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const savings = cartItems.reduce((sum, item) => sum + item.price * (item.discount / 100) * item.quantity, 0);
    const shipping = subtotal > 250 || subtotal === 0 ? 0 : 12;
    return { subtotal, savings, shipping, total: Math.max(0, subtotal - savings + shipping) };
  }, [cart]);

  const value = { cart, cartItems, wishlist, wishlistItems, recentlyViewed, orders, dark, toast, totals, addToCart, removeFromCart, updateQuantity, clearCart, toggleWishlist, moveToCart, viewProduct, placeOrder, setDark, notify };
  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export const useStore = () => useContext(StoreContext);
