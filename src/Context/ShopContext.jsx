import React, { createContext, useState } from "react";
import all_product from "../Components/Assets/all_product";

export const ShopContext = createContext(null);

// Build a default cart keyed by product.id
const getDefaultCart = () => {
  const cart = {};
  all_product.forEach((p) => {
    cart[p.id] = 0;
  });
  return cart;
};

const ShopContextProvider = (props) => {
  const [cart, setCart] = useState(getDefaultCart());

  // increment quantity for itemId
  const addToCart = (itemId) => {
    setCart((prev) => ({
      ...prev,
      [itemId]: (prev[itemId] || 0) + 1,
    }));
  };

  // decrement quantity for itemId (never below 0)
  const removefromCart = (itemId) => {
    setCart((prev) => ({
      ...prev,
      [itemId]: Math.max((prev[itemId] || 0) - 1, 0),
    }));
  };

  const contextValue = {
    all_product,
    cart,
    addToCart,
    removefromCart,
  };

  return (
    <ShopContext.Provider value={contextValue}>
      {props.children}
    </ShopContext.Provider>
  );
};

export default ShopContextProvider;
