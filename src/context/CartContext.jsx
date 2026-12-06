import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { SHOP } from "../config/shop.js";
import { STYLES_BY_SLUG } from "../data/catalog.js";

const KEY = `cart:${SHOP.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}:v1`;

// Bump when the stored shape changes: a payload tagged with another version is
// discarded instead of being half-understood.
const SCHEMA = 1;

const CartContext = createContext(null);

const keyOf = (item) => `${item.style}|${item.colour}|${item.size}`;

// Only identity and choice are stored - never a price. The price is read from
// the catalog on every render, so a bag saved before a price change shows the
// current price. Lines whose style no longer exists are dropped quietly.
function clean(list) {
  if (!Array.isArray(list)) return [];
  return list
    .filter((i) => i && typeof i.style === "string" && STYLES_BY_SLUG[i.style])
    .map((i) => ({
      style: i.style,
      colour: String(i.colour ?? ""),
      size: String(i.size ?? ""),
      qty: Math.max(1, Math.min(99, Math.floor(Number(i.qty) || 1)))
    }));
}

function readStored() {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) ?? "null");
    if (Array.isArray(raw)) return clean(raw); // untagged payload
    if (raw && raw.v === SCHEMA) return clean(raw.items);
    return [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(readStored);
  // دراور السلة: بيتفتح لما تضيف قطعة، وبيعرض اللي اتضافت.
  const [drawerItem, setDrawerItem] = useState(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify({ v: SCHEMA, items }));
    } catch {
      /* private mode: the cart simply will not persist */
    }
  }, [items]);

  // keep tabs in sync
  useEffect(() => {
    const onStorage = (e) => {
      if (e.key === KEY) setItems(readStored());
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const add = useCallback((item) => {
    setItems((prev) => {
      const k = keyOf(item);
      const found = prev.find((i) => keyOf(i) === k);
      if (found) {
        return prev.map((i) =>
          keyOf(i) === k ? { ...i, qty: i.qty + (item.qty || 1) } : i
        );
      }
      return [...prev, { ...item, qty: item.qty || 1 }];
    });
    setDrawerItem(item);
    setDrawerOpen(true);
  }, []);

  const setQty = useCallback((key, qty) => {
    setItems((prev) =>
      prev
        .map((i) => (keyOf(i) === key ? { ...i, qty: Math.max(0, qty) } : i))
        .filter((i) => i.qty > 0)
    );
  }, []);

  const remove = useCallback((key) => {
    setItems((prev) => prev.filter((i) => keyOf(i) !== key));
  }, []);

  const clear = useCallback(() => setItems([]), []);

  const lines = useMemo(
    () =>
      items
        .map((item) => {
          const style = STYLES_BY_SLUG[item.style];
          if (!style) return null;
          const colour =
            style.colours.find((c) => c.slug === item.colour) ?? style.colours[0];
          return {
            key: keyOf(item),
            qty: item.qty,
            size: item.size || "",
            style,
            colour,
            line: style.price * item.qty
          };
        })
        .filter(Boolean),
    [items]
  );

  const count = lines.reduce((n, l) => n + l.qty, 0);
  const total = lines.reduce((n, l) => n + l.line, 0);

  const value = useMemo(
    () => ({ items, lines, count, total, add, setQty, remove, clear, keyOf, drawerItem, drawerOpen, setDrawerOpen }),
    [items, lines, count, total, add, setQty, remove, clear, drawerItem, drawerOpen]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}
