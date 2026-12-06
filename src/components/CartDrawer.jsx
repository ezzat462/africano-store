import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import { STYLES_BY_SLUG } from "../data/catalog.js";
import { brandOf, colourName, money, styleName } from "../lib/shop.js";

// دراور السلة: بيتفتح أول ما تضيف قطعة، وبيعرض اللي اتضافت مع الإجمالي.
// بيطلع من جهة البداية (اليمين في العربي) عشان ميغطيش على طيران المنتج
// للسلة اللي بيخلص في الهيدر على الشمال.
export default function CartDrawer() {
  const cart = useCart();
  const { drawerItem, drawerOpen, setDrawerOpen, total } = cart;

  useEffect(() => {
    if (!drawerOpen) return;
    const onKey = (e) => e.key === "Escape" && setDrawerOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [drawerOpen, setDrawerOpen]);

  const style = drawerItem ? STYLES_BY_SLUG[drawerItem.style] : null;
  const colour = style
    ? style.colours.find((c) => c.slug === drawerItem.colour) ?? style.colours[0]
    : null;

  return (
    <>
      <div
        className={`drawer-backdrop${drawerOpen ? " is-on" : ""}`}
        aria-hidden="true"
        onClick={() => setDrawerOpen(false)}
      />
      <aside
        className={`drawer${drawerOpen ? " is-on" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label={"السلة"}
        aria-hidden={!drawerOpen}
      >
        <div className="drawer-head">
          <h2>{"اتضافت للسلة ✓"}</h2>
          <button
            type="button"
            className="dialog-close"
            aria-label={"اقفل"}
            onClick={() => setDrawerOpen(false)}
          >
            ✕
          </button>
        </div>
        {style && colour && (
          <div className="drawer-item">
            <img src={colour.image} alt="" width="84" height="84" />
            <div>
              <p className="cart-brand ltr">{brandOf(style)}</p>
              <p className="drawer-name">{styleName(style)}</p>
              <p className="cart-meta">{`${colourName(colour)} · ${drawerItem.size} · ×${drawerItem.qty}`}</p>
              <p className="drawer-price">{money(style.price * (drawerItem.qty || 1))}</p>
            </div>
          </div>
        )}
        <p className="drawer-total">
          <span>{"الإجمالي في السلة"}</span>
          <strong>{money(total)}</strong>
        </p>
        <Link className="btn btn-gold w-full" to="/cart" onClick={() => setDrawerOpen(false)}>
          {"روح للسلة"}
        </Link>
        <button
          className="btn btn-ghost w-full"
          type="button"
          style={{ marginTop: 8 }}
          onClick={() => setDrawerOpen(false)}
        >
          {"كمّل تسوق"}
        </button>
      </aside>
    </>
  );
}
