import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

import { PRODUCTS } from "./catalog";
import { calculateCartSummary, type CartLine, type CartSummary } from "./store-logic";

export interface DemoOrder {
  reference: string;
  customerName: string;
  items: Array<{ productName: string; size: string; quantity: number; unitPrice: number }>;
  summary: CartSummary;
}

interface StoreContextValue {
  cartLines: CartLine[];
  wishlist: string[];
  cartCount: number;
  cartSummary: CartSummary;
  lastOrder: DemoOrder | null;
  addToCart: (productId: string, size: string, quantity?: number) => void;
  changeQuantity: (productId: string, size: string, delta: number) => void;
  removeFromCart: (productId: string, size: string) => void;
  toggleWishlist: (productId: string) => void;
  completeDemoOrder: (customerName: string) => DemoOrder | null;
}

const StoreContext = createContext<StoreContextValue | null>(null);

function readStoredCart(): CartLine[] {
  try {
    const raw = window.localStorage.getItem("noire-cart-v1");
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(parsed)) return [];

    return parsed.flatMap((item: unknown) => {
      if (!item || typeof item !== "object") return [];
      const record = item as Record<string, unknown>;
      const productId = record["productId"];
      const size = record["size"];
      const quantity = record["quantity"];
      const knownProduct = PRODUCTS.some((product) => product.id === productId);
      if (
        typeof productId !== "string" ||
        !knownProduct ||
        typeof size !== "string" ||
        typeof quantity !== "number" ||
        !Number.isInteger(quantity) ||
        quantity < 1
      ) {
        return [];
      }
      return [{ productId, size, quantity }];
    });
  } catch {
    return [];
  }
}

function readStoredWishlist(): string[] {
  try {
    const raw = window.localStorage.getItem("noire-wishlist-v1");
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item: unknown): item is string =>
        typeof item === "string" && PRODUCTS.some((product) => product.id === item),
    );
  } catch {
    return [];
  }
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [cartLines, setCartLines] = useState<CartLine[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [lastOrder, setLastOrder] = useState<DemoOrder | null>(null);

  useEffect(() => {
    setCartLines(readStoredCart());
    setWishlist(readStoredWishlist());
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem("noire-cart-v1", JSON.stringify(cartLines));
      window.localStorage.setItem("noire-wishlist-v1", JSON.stringify(wishlist));
    } catch {
      // The demo remains usable if browser storage is unavailable.
    }
  }, [cartLines, wishlist, hydrated]);

  const cartSummary = useMemo(() => calculateCartSummary(cartLines), [cartLines]);
  const cartCount = cartLines.reduce((sum, line) => sum + line.quantity, 0);

  const value = useMemo<StoreContextValue>(
    () => ({
      cartLines,
      wishlist,
      cartCount,
      cartSummary,
      lastOrder,
      addToCart: (productId, size, quantity = 1) => {
        setCartLines((current) => {
          const existing = current.find((line) => line.productId === productId && line.size === size);
          if (existing) {
            return current.map((line) =>
              line.productId === productId && line.size === size
                ? { ...line, quantity: line.quantity + quantity }
                : line,
            );
          }
          return [...current, { productId, size, quantity }];
        });
      },
      changeQuantity: (productId, size, delta) => {
        setCartLines((current) =>
          current.flatMap((line) => {
            if (line.productId !== productId || line.size !== size) return [line];
            const quantity = line.quantity + delta;
            return quantity > 0 ? [{ ...line, quantity }] : [];
          }),
        );
      },
      removeFromCart: (productId, size) => {
        setCartLines((current) => current.filter((line) => line.productId !== productId || line.size !== size));
      },
      toggleWishlist: (productId) => {
        setWishlist((current) =>
          current.includes(productId)
            ? current.filter((id) => id !== productId)
            : [...current, productId],
        );
      },
      completeDemoOrder: (customerName) => {
        if (cartLines.length === 0) return null;
        const order: DemoOrder = {
          reference: `NOI-${String(Date.now()).slice(-7)}`,
          customerName,
          items: cartLines.flatMap((line) => {
            const product = PRODUCTS.find((item) => item.id === line.productId);
            return product
              ? [{ productName: product.name, size: line.size, quantity: line.quantity, unitPrice: product.price }]
              : [];
          }),
          summary: calculateCartSummary(cartLines),
        };
        setLastOrder(order);
        setCartLines([]);
        return order;
      },
    }),
    [cartLines, cartCount, cartSummary, lastOrder, wishlist],
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreContextValue {
  const store = useContext(StoreContext);
  if (!store) throw new Error("useStore must be used inside StoreProvider");
  return store;
}