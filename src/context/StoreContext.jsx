import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

const StoreContext = createContext(undefined);

export const StoreProvider = ({ children }) => {
  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem('luxe_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [wishlist, setWishlist] = useState(() => {
    try {
      const saved = localStorage.getItem('luxe_wishlist');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [toastMessage, setToastMessage] = useState(null);

  useEffect(() => {
    localStorage.setItem('luxe_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('luxe_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  const showToast = useCallback((msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 2800);
  }, []);

  const addToCart = useCallback(
    (product, size, color, quantity = 1) => {
      const chosenSize = size || product.sizes[0];
      const chosenColor = color || product.colors[0];

      setCart((prev) => {
        const idx = prev.findIndex(
          (item) =>
            item.product.id === product.id &&
            item.selectedSize === chosenSize &&
            item.selectedColor.name === chosenColor.name
        );
        if (idx > -1) {
          const updated = [...prev];
          updated[idx] = {
            ...updated[idx],
            quantity: updated[idx].quantity + quantity,
          };
          return updated;
        }
        return [
          ...prev,
          {
            product,
            selectedSize: chosenSize,
            selectedColor: chosenColor,
            quantity,
          },
        ];
      });
      showToast(`Added "${product.name}" to your shopping bag.`);
    },
    [showToast]
  );

  const removeFromCart = useCallback((productId, size, colorName) => {
    setCart((prev) =>
      prev.filter(
        (item) =>
          !(
            item.product.id === productId &&
            item.selectedSize === size &&
            item.selectedColor.name === colorName
          )
      )
    );
  }, []);

  const updateQuantity = useCallback(
    (productId, size, colorName, quantity) => {
      if (quantity <= 0) {
        removeFromCart(productId, size, colorName);
        return;
      }
      setCart((prev) =>
        prev.map((item) =>
          item.product.id === productId &&
          item.selectedSize === size &&
          item.selectedColor.name === colorName
            ? { ...item, quantity }
            : item
        )
      );
    },
    [removeFromCart]
  );

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const toggleWishlist = useCallback(
    (product) => {
      setWishlist((prev) => {
        const exists = prev.some((p) => p.id === product.id);
        if (exists) {
          showToast(`Removed "${product.name}" from wishlist.`);
          return prev.filter((p) => p.id !== product.id);
        } else {
          showToast(`Saved "${product.name}" to wishlist.`);
          return [...prev, product];
        }
      });
    },
    [showToast]
  );

  const isInWishlist = useCallback(
    (productId) => wishlist.some((p) => p.id === productId),
    [wishlist]
  );

  const moveWishlistToCart = useCallback(
    (product) => {
      addToCart(product, product.sizes[0], product.colors[0], 1);
      setWishlist((prev) => prev.filter((p) => p.id !== product.id));
    },
    [addToCart]
  );

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartSubtotal = cart.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  return (
    <StoreContext.Provider
      value={{
        cart,
        wishlist,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        toggleWishlist,
        isInWishlist,
        moveWishlistToCart,
        cartCount,
        cartSubtotal,
        toastMessage,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used within StoreProvider');
  return ctx;
};
