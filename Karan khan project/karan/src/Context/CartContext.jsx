import { createContext, useContext, useState } from "react";

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [open, setOpen] = useState(false);
  const [items, setItems] = useState([]);

  const openCart = () => setOpen(true);
  const closeCart = () => setOpen(false);
  const toggleCart = () => setOpen((p) => !p);

  const addItem = (product, qty = 1) => {
    if (!product) return;

    const id = product.id || product._id || product.slug;

    setItems((prev) => {
      const exists = prev.find((i) => i.id === id);

      if (exists) {
        return prev.map((i) =>
          i.id === id ? { ...i, qty: i.qty + qty } : i
        );
      }

      return [
        ...prev,
        {
          id: id,
          name: product.name,
          image: product.image,
          price: product.salePrice ?? product.price ?? 0,
          qty: qty,
        },
      ];
    });

    openCart();
  };

  const removeItem = (id) =>
    setItems((prev) => prev.filter((i) => i.id !== id));

  const updateQty = (id, qty) => {
    if (qty <= 0) return removeItem(id);

    setItems((prev) =>
      prev.map((i) => (i.id === id ? { ...i, qty } : i))
    );
  };

  const subtotal = items.reduce((sum, i) => sum + i.price * i.qty, 0);
  const shipping = items.length ? 250 : 0;
  const total = subtotal + shipping;
  const count = items.reduce((sum, i) => sum + i.qty, 0);

  const clearCart = () => setItems([]);

  return (
    <CartContext.Provider
      value={{
        open,
        openCart,
        closeCart,
        toggleCart,
        items,
        addItem,
        removeItem,
        updateQty,
        clearCart,
        subtotal,
        shipping,
        total,
        count,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);

  if (!ctx) {
    throw new Error("useCart must be used inside CartProvider");
  }

  return ctx;
}