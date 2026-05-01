import { create } from 'zustand';

const useCartStore = create((set, get) => ({
  cartItems: [],
  
  addToCart: (product, quantity = 1) => {
    const items = get().cartItems;
    const existingItem = items.find((item) => item._id === product._id);
    
    if (existingItem) {
      set({
        cartItems: items.map((item) =>
          item._id === product._id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        )
      });
    } else {
      set({
        cartItems: [...items, { ...product, quantity }]
      });
    }
  },
  
  removeFromCart: (productId) => {
    set({
      cartItems: get().cartItems.filter((item) => item._id !== productId)
    });
  },
  
  updateQuantity: (productId, quantity) => {
    if (quantity <= 0) {
      get().removeFromCart(productId);
      return;
    }
    
    set({
      cartItems: get().cartItems.map((item) =>
        item._id === productId ? { ...item, quantity } : item
      )
    });
  },
  
  clearCart: () => {
    set({ cartItems: [] });
  },
  
  getCartTotal: () => {
    return get().cartItems.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    );
  },
  
  getCartCount: () => {
    return get().cartItems.reduce((count, item) => count + item.quantity, 0);
  }
}));

export default useCartStore;
