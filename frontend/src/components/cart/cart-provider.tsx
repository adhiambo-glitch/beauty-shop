
"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type { ReactNode } from "react";
import type { Product } from "@/data/products";
import { products } from "@/data/products";

const CART_STORAGE_KEY = "glow-and-glam-cart";

interface StoredCartItem {
  productId: string;
  quantity: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

interface CartContextValue {
  items: CartItem[];
  itemCount: number;
  subtotal: number;
  isLoaded: boolean;
  addToCart: (product: Product, quantity?: number) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextValue | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [storedItems, setStoredItems] = useState<StoredCartItem[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load the saved cart from the browser after the component mounts.
  useEffect(() => {
    let cancelled = false;

    async function loadCart() {
      await Promise.resolve();

      try {
        const savedCart = localStorage.getItem(CART_STORAGE_KEY);

        if (savedCart) {
          const parsed: unknown = JSON.parse(savedCart);

          if (Array.isArray(parsed)) {
            const validItems = parsed.filter(
              (item): item is StoredCartItem =>
                typeof item?.productId === "string" &&
                Number.isInteger(item?.quantity) &&
                item.quantity > 0 &&
                products.some(
                  (product) => product.id === item.productId
                )
            );

            if (!cancelled) {
              setStoredItems(validItems);
            }
          }
        }
      } catch {
        localStorage.removeItem(CART_STORAGE_KEY);
      }

      if (!cancelled) {
        setIsLoaded(true);
      }
    }

    void loadCart();

    return () => {
      cancelled = true;
    };
  }, []);

  // Save cart changes to browser storage.
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(
        CART_STORAGE_KEY,
        JSON.stringify(storedItems)
      );
    }
  }, [storedItems, isLoaded]);

  // Add a product or increase its existing quantity.
  const addToCart = useCallback(
    (product: Product, quantity = 1) => {
      const amount = Math.max(1, Math.floor(quantity));

      setStoredItems((current) => {
        const existing = current.find(
          (item) => item.productId === product.id
        );

        if (existing) {
          return current.map((item) =>
            item.productId === product.id
              ? { ...item, quantity: item.quantity + amount }
              : item
          );
        }

        return [
          ...current,
          {
            productId: product.id,
            quantity: amount,
          },
        ];
      });
    },
    []
  );

  // Update quantity or remove the product when quantity reaches zero.
  const updateQuantity = useCallback(
    (productId: string, quantity: number) => {
      const amount = Math.floor(quantity);

      if (amount < 1) {
        setStoredItems((current) =>
          current.filter((item) => item.productId !== productId)
        );
        return;
      }

      setStoredItems((current) =>
        current.map((item) =>
          item.productId === productId
            ? { ...item, quantity: amount }
            : item
        )
      );
    },
    []
  );

  // Remove an individual product.
  const removeFromCart = useCallback((productId: string) => {
    setStoredItems((current) =>
      current.filter((item) => item.productId !== productId)
    );
  }, []);

  // Empty the entire cart.
  const clearCart = useCallback(() => {
    setStoredItems([]);
  }, []);

  // Resolve saved product IDs against the current catalogue.
  const items = useMemo<CartItem[]>(
    () =>
      storedItems.flatMap((item) => {
        const product = products.find(
          (entry) => entry.id === item.productId
        );

        return product
          ? [{ product, quantity: item.quantity }]
          : [];
      }),
    [storedItems]
  );

  // Total number of individual units in the cart.
  const itemCount = useMemo(
    () =>
      items.reduce(
        (total, item) => total + item.quantity,
        0
      ),
    [items]
  );

  // Calculate the cart subtotal.
  const subtotal = useMemo(
    () =>
      items.reduce(
        (total, item) =>
          total + item.product.price * item.quantity,
        0
      ),
    [items]
  );

  const value = useMemo(
    () => ({
      items,
      itemCount,
      subtotal,
      isLoaded,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
    }),
    [
      items,
      itemCount,
      subtotal,
      isLoaded,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
    ]
  );

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
}

// Access shared cart functionality from any client component.
export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error(
      "useCart must be used inside a CartProvider."
    );
  }

  return context;
}
