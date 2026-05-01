import { createContext, useContext, useState } from "react";

const WishlistContext = createContext(null);

export function WishlistProvider({ children }) {

  const [items, setItems] = useState([]);

  const addWishlist = (product) => {
  setItems(prev => {
    const exists = prev.find(i => i.id === product.id);

    if (exists) {
      return prev.filter(i => i.id !== product.id);
    }

    return [...prev, product];
  });
};

  const removeWishlist = (id) => {
    setItems(prev => prev.filter(i => i.id !== id));
  };

  const count = items.length;

  return (
    <WishlistContext.Provider value={{
      items,
      addWishlist,
      removeWishlist,
      count
    }}>
      {children}
    </WishlistContext.Provider>
  );
}

export const useWishlist = () => useContext(WishlistContext);