import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { CATEGORIES, STYLES } from "../data/catalog.js";
import { brandOf, catName, styleBlurb, styleName } from "../lib/shop.js";
import { SHOP } from "../config/shop.js";
import ProductCard from "../components/ProductCard.jsx";

export default function Shop() {
  const [params, setParams] = useSearchParams();
  const [term, setTerm] = useState(params.get("q") ?? "");

  const SORTS = [
    ["featured", "المختار"],
    ["new", "الأحدث الأول"],
    ["price-asc", "السعر: من الأقل"],
    ["price-desc", "السعر: من الأعلى"]
  ];

  const q = (params.get("q") ?? "").trim();
  const category = params.get("category") ?? "";
  const brand = params.get("brand") ?? "";
  const sort = params.get("sort") ?? "featured";

  // Keep the search box in sync with the URL (back/forward, filter chips
  // clearing q, or arriving from the header search).
  useEffect(() => {
    setTerm(q);
  }, [q]);

  const href = (over) => {
    const next = new URLSearchParams(params);
    Object.entries(over).forEach(([k, v]) => (v ? next.set(k, v) : next.delete(k)));
    const s = next.toString();
    return `/shop${s ? `?${s}` : ""}`;
  };

  const brands = useMemo(() => {
    const list = [];
    STYLES.forEach((s) => {
      const b = s.brand || "house";
      if (!list.includes(b)) list.push(b);
    });
    return list.sort((a, b) =>
      a === "house" ? -1 : b === "house" ? 1 : a.localeCompare(b)
    );
  }, []);

  const results = useMemo(() => {
    const match = (s) => {
      if (category && s.category !== category) return false;
      if (brand === "house" && s.brand) return false;
      if (brand && brand !== "house" && s.brand !== brand) return false;
      if (q) {
        const hay = `${s.name} ${styleName(s)} ${brandOf(s)} ${catName(s.category)} ${s.blurb} ${styleBlurb(s)}`.toLowerCase();
        if (!hay.includes(q.toLowerCase())) return false;
      }
      return true;
    };
    const list = STYLES.filter(match);
    if (sort === "price-asc") list.sort((a, b) => a.price - b.price);
    else if (sort === "price-desc") list.sort((a, b) => b.price - a.price);
    else if (sort === "new") list.sort((a, b) => b.added - a.added);
    else list.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0) || b.added - a.added);
    return list;
  }, [q, category, brand, sort]);

  const title = q
    ? `نتيجة البحث: «${q}»`
    : category
    ? catName(category)
    : brand
    ? brand === "house"
      ? SHOP.name
      : brand
    : "كل حاجة في المحل";

  const active = [
    q && { label: `«${q}»`, to: href({ q: "" }) },
    category && { label: catName(category), to: href({ category: "" }) },
    brand && { label: brand === "house" ? SHOP.name : brand, to: href({ brand: "" }) }
  ].filter(Boolean);

  return (
    <>
      <div className="wrap page-head">
        <nav className="crumbs" aria-label={"المحل"}>
          <Link to="/">{"الرئيسية"}</Link>
          <span aria-hidden="true">/</span>
          <span>{"المحل"}</span>
        </nav>
        <h1 className="page-title">{title}</h1>
        <p className="page-sub">{`${results.length} موديل`}</p>
      </div>

      <div className="wrap">
        <div className="filters">
          <div className="filter-row">
            <span className="filter-label">{"القسم"}</span>
            <div className="filter-row">
              <Link className={`chip${!category ? " is-on" : ""}`} to={href({ category: "" })}>{"الكل"}</Link>
              {CATEGORIES.map((c) => (
                <Link
                  key={c.slug}
                  className={`chip${category === c.slug ? " is-on" : ""}`}
                  to={href({ category: c.slug })}
                >
                  {catName(c.slug)}
                </Link>
              ))}
            </div>
          </div>
          <div className="filter-row">
            <span className="filter-label">{"الماركة"}</span>
            <div className="filter-row">
              <Link className={`chip${!brand ? " is-on" : ""}`} to={href({ brand: "" })}>{"كل الماركات"}</Link>
              {brands.map((b) => (
                <Link
                  key={b}
                  className={`chip${brand === b ? " is-on" : ""}`}
                  to={href({ brand: b })}
                >
                  {b === "house" ? SHOP.name : b}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {active.length > 0 && (
          <div className="active-filters">
            {active.map((a) => (
              <Link className="chip chip-x" to={a.to} key={a.label}>
                {a.label} <span aria-hidden="true">×</span>
              </Link>
            ))}
            <Link className="link-clear" to="/shop">{"امسح الكل"}</Link>
          </div>
        )}

        <div className="shop-toolbar">
          <form
            className="search-line"
            role="search"
            onSubmit={(e) => {
              e.preventDefault();
              setParams((prev) => {
                const next = new URLSearchParams(prev);
                term.trim() ? next.set("q", term.trim()) : next.delete("q");
                return next;
              });
            }}
          >
            <label className="sr-only" htmlFor="shop-q">{"دوّر على موديل أو ماركة"}</label>
            <input
              id="shop-q"
              type="search"
              value={term}
              onChange={(e) => setTerm(e.target.value)}
              placeholder={"دوّر على موديل أو ماركة"}
              autoComplete="off"
            />
            <button className="btn btn-ghost" type="submit">{"دوّر"}</button>
          </form>

          <label className="select-wrap">
            {"ترتيب"}
            <select
              value={sort}
              onChange={(e) => {
                const value = e.target.value;
                setParams((prev) => {
                  const next = new URLSearchParams(prev);
                  value === "featured" ? next.delete("sort") : next.set("sort", value);
                  return next;
                });
              }}
            >
              {SORTS.map(([v, label]) => (
                <option key={v} value={v}>{label}</option>
              ))}
            </select>
          </label>
        </div>

        {results.length > 0 ? (
          <div className="grid">
            {results.map((s) => <ProductCard key={s.slug} style={s} />)}
          </div>
        ) : (
          <div className="empty">
            <h2>{"مفيش حاجة بالاسم ده"}</h2>
            <p>{"جرّب كلمة تانية، أو ابدأ من كل حاجة في المحل."}</p>
            <Link className="btn btn-gold" to="/shop">{"شوف كل حاجة"}</Link>
          </div>
        )}
      </div>
    </>
  );
}
