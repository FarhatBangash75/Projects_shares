import { createContext, useContext, useState } from "react";

const CompareContext = createContext(null);

export function CompareProvider({ children }) {

  const [items, setItems] = useState([]);

 const addCompare = (product) => {
  setItems(prev => {

    if(prev.find(i => i.id === product.id)) return prev;

    if(prev.length >= 2){
      alert("You can compare only 2 products");
      return prev;
    }

    return [...prev, product];
  });
};

  const removeCompare = (id) => {
    setItems(prev => prev.filter(i => i.id !== id));
  };

  const count = items.length;

  return (
    <CompareContext.Provider value={{
      items,
      addCompare,
      removeCompare,
      count
    }}>
      {children}
    </CompareContext.Provider>
  );
}

export const useCompare = () => useContext(CompareContext);