import React, { createContext, useContext, useState, useEffect } from 'react';

const BasketContext = createContext();

export const BasketProvider = ({ children }) => {
  const storedBasket = localStorage.getItem('basket');
  const [basket, setBasket] = useState(storedBasket ? JSON.parse(storedBasket) : []);

  const [isBasketOpen, setBasketOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('basket', JSON.stringify(basket));
  }, [basket]);

  const openBasket = () => setBasketOpen(true);
  const closeBasket = () => setBasketOpen(false);

  const addToBasket = (product) => {
    setBasket(prev => {
      const exist = prev.find(item => item.id === product.id);
      if (exist) {
        return prev.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      } else {
        return [...prev, { ...product, quantity: 1 }];
      }
    });
  };

  const increaseQuantity = (productId) => {
    setBasket(prev =>
      prev.map(item =>
        item.id === productId ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  const decreaseQuantity = (productId) => {
    setBasket(prev =>
      prev.map(item =>
        item.id === productId && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
    );
  };

  const removeFromBasket = (productId) => {
    setBasket(prev => prev.filter(item => item.id !== productId));
  };

  const basketCount = basket.reduce((total, item) => total + item.quantity, 0);

  const basketTotal = basket.reduce((total, item) => total + item.price * item.quantity, 0);

  return (
    <BasketContext.Provider
      value={{
        basket,
        addToBasket,
        increaseQuantity,
        decreaseQuantity,
        removeFromBasket,
        basketCount,
        basketTotal,
        isBasketOpen,
        openBasket,
        closeBasket
      }}
    >
      {children}
    </BasketContext.Provider>
  );
};

export const useBasket = () => useContext(BasketContext);