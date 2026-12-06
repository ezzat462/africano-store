import { Link } from "react-router-dom";
import { SHOP } from "../config/shop.js";
import { useCart } from "../context/CartContext.jsx";
import { brandOf, colourName, demoNote, featured, money, styleName, variantLabel } from "../lib/shop.js";
import ProductCard from "../components/ProductCard.jsx";

export default function Cart() {
  const cart = useCart();
  const { lines, count, total } = cart;

  return (
    <>
      <div className="wrap page-head">
        <nav className="crumbs" aria-label={"السلة"}>
          <Link to="/">{"الرئيسية"}</Link>
          <span aria-hidden="true">/</span>
          <span>{"السلة"}</span>
        </nav>
        <h1 className="page-title">{"سلة التسوق"}</h1>
        <p className="page-sub">{`${count} قطع`}</p>
      </div>

      <div className="wrap cart-layout">
        <div>
          {lines.length === 0 ? (
            <>
              <div className="empty">
                <h2>{"السلة فاضية"}</h2>
                <p>{"اختار حاجة من الاستاند وهتستناك هنا."}</p>
                <Link className="btn btn-gold" to="/shop">{"شوف كل حاجة"}</Link>
              </div>
              <section className="sec sec-tight">
                <div className="sec-head">
                  <div>
                    <span className="sec-label">{"ممكن يعجبك"}</span>
                    <h2 className="sec-title">{"من الاستاند"}</h2>
                  </div>
                  <Link className="link-arrow" to="/shop">{"شوف الكل"} <span aria-hidden="true">→</span></Link>
                </div>
                <div className="grid grid-3">
                  {featured(3).map((s) => <ProductCard key={s.slug} style={s} />)}
                </div>
              </section>
            </>
          ) : (
            <>
              <div>
                {lines.map((line) => (
                  <div className="cart-row" key={line.key}>
                    <Link
                      className="cart-thumb"
                      to={`/product/${line.style.slug}?colour=${line.colour.slug}`}
                    >
                      <img
                        src={line.colour.image}
                        alt={`${styleName(line.style)} — ${colourName(line.colour)}`}
                        width="120"
                        height="120"
                      />
                    </Link>
                    <div className="cart-info">
                      <p className="cart-brand ltr">{brandOf(line.style)}</p>
                      <h2 className="cart-name">
                        <Link to={`/product/${line.style.slug}?colour=${line.colour.slug}`}>
                          {styleName(line.style)}
                        </Link>
                      </h2>
                      <p className="cart-meta">
                        {variantLabel(colourName(line.colour), line.size)}
                      </p>
                      <div className="qty" role="group" aria-label={`${"الكمية"} — ${styleName(line.style)}`}>
                        <button
                          type="button"
                          aria-label={"قلّل الكمية"}
                          onClick={() => cart.setQty(line.key, line.qty - 1)}
                        >
                          −
                        </button>
                        <span key={line.qty} className="qty__n" aria-live="polite">{line.qty}</span>
                        <button
                          type="button"
                          aria-label={"زوّد الكمية"}
                          onClick={() => cart.setQty(line.key, line.qty + 1)}
                        >
                          +
                        </button>
                      </div>
                      <button
                        type="button"
                        className="link-remove"
                        onClick={() => cart.remove(line.key)}
                      >
                        {"امسح"}
                      </button>
                    </div>
                    <p className="cart-price">
                      {money(line.line)}
                      {line.qty > 1 && (
                        <span className="cart-unit">
                          {`${money(line.style.price)} للقطعة`}
                        </span>
                      )}
                    </p>
                  </div>
                ))}
              </div>
              <p className="summary-note" style={{ marginTop: 24 }}>
                {"المقاس واللون محفوظين مع كل قطعة. السعر والمتاح بيتأكدوا من المحل قبل التسليم."}
              </p>
            </>
          )}
        </div>

        {lines.length > 0 && (
          <aside className="summary">
            <h2>{"ملخص الطلب"}</h2>
            <div className="summary-row">
              <span>{"الإجمالي"}</span>
              <strong>{money(total)}</strong>
            </div>
            <p className="summary-note">{"الشحن بيتظبط على واتساب بعد ما تبعت الطلب. الدفع كاش عند الاستلام، أو استلم من المحل."}</p>
            <Link className="btn btn-gold w-full" to="/checkout">{"إتمام الطلب"}</Link>
            <Link className="btn btn-ghost w-full" style={{ marginTop: 8 }} to="/shop">
              {"كمّل تسوق"}
            </Link>
            {SHOP.demoData && <p className="demo-tag">{demoNote()}</p>}
          </aside>
        )}
      </div>
    </>
  );
}
