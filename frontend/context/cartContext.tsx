"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

export type CartItem = {
  cartId: string;
  id: number;
  name: string;
  price: number;
  image: string;
  quantity: number;
  color?: string;
  material?: string;
  personalization?: string;
  chain?: string;
};

type NewCartItem = Omit<CartItem, "cartId">;

type CartContextType = {
  cart: CartItem[];
  count: number;
  subtotal: number;
  ready: boolean;
  addItem: (item: NewCartItem) => void;
  updateQuantity: (cartId: string, quantity: number) => void;
  removeItem: (cartId: string) => void;
  clearCart: () => void;
};

const CART_KEY = "mes-boucles-cart";

const CartContext = createContext<CartContextType | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(CART_KEY);

      if (stored) {
        const parsed = JSON.parse(stored);

        if (Array.isArray(parsed)) {
          setCart(parsed);
        }
      }
    } catch (error) {
      console.error("Erreur de lecture du panier :", error);
    } finally {
      setReady(true);
    }
  }, []);

  useEffect(() => {
    if (ready) {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
    }
  }, [cart, ready]);

  const addItem = useCallback((item: NewCartItem) => {
    setCart((previous) => {
      const existing = previous.find(
        (product) =>
          product.id === item.id &&
          product.color === item.color &&
          product.material === item.material &&
          product.personalization === item.personalization &&
          product.chain === item.chain,
      );

      if (existing) {
        return previous.map((product) =>
          product.cartId === existing.cartId
            ? {
                ...product,
                quantity: product.quantity + item.quantity,
              }
            : product,
        );
      }

      return [
        ...previous,
        {
          ...item,
          cartId: crypto.randomUUID(),
        },
      ];
    });
  }, []);

  const updateQuantity = useCallback((cartId: string, quantity: number) => {
    if (!Number.isInteger(quantity) || quantity < 1) return;

    setCart((previous) =>
      previous.map((item) =>
        item.cartId === cartId ? { ...item, quantity } : item,
      ),
    );
  }, []);

  const removeItem = useCallback((cartId: string) => {
    setCart((previous) => previous.filter((item) => item.cartId !== cartId));
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const value = useMemo(
    () => ({
      cart,
      count: cart.reduce((total, item) => total + item.quantity, 0),
      subtotal: cart.reduce(
        (total, item) => total + item.price * item.quantity,
        0,
      ),
      ready,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
    }),
    [cart, ready, addItem, updateQuantity, removeItem, clearCart],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart doit être utilisé dans CartProvider.");
  }

  return context;
}
