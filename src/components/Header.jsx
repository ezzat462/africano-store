import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { SHOP } from "../config/shop.js";
import { useCart } from "../context/CartContext.jsx";
import { waLink } from "../lib/shop.js";

const SearchIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
    <circle cx="11" cy="11" r="7" />
    <path d="M16.5 16.5 21 21" />
  </svg>
);

const BagIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
    <path d="M6 8h12l-1 12H7L6 8Z" />
    <path d="M9 8V6.2a3 3 0 0 1 6 0V8" />
  </svg>
);

export default function Header() {
  const { count } = useCart();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [q, setQ] = useState("");
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Keep the search box in sync with the URL (back/forward, or arriving
  // from a search elsewhere), instead of keeping stale text.
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    setQ(params.get("q") ?? "");
  }, [location.search]);

  const LINKS = [
    { to: "/shop", label: "كل حاجة" },
    { to: "/shop?sort=new", label: "الجديد" },
    { href: "/#lookbook", label: "اللوك بوك" },
    { href: "/#visit", label: "زورنا" }
  ];

  useEffect(() => {
    document.body.classList.toggle("nav-open", open);
    return () => document.body.classList.remove("nav-open");
  }, [open]);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const submit = (e) => {
    e.preventDefault();
    const term = q.trim();
    navigate(term ? `/shop?q=${encodeURIComponent(term)}` : "/shop");
    setOpen(false);
  };

  return (
    <>
      <header className={scrolled ? "site-header site-header--scrolled" : "site-header"}>
        <div className="header-inner">
          <Link className="brandmark" to="/" aria-label={`${SHOP.name} — الصفحة الرئيسية`}>
            <span className="brandmark-chip">
              <img src={SHOP.logo} alt={SHOP.logoAlt} width="52" height="52" />
            </span>
          </Link>

          <nav className="nav" aria-label={"التنقل الأساسي"}>
            {LINKS.map((l) =>
              l.to ? (
                <Link key={l.label} to={l.to}>{l.label}</Link>
              ) : (
                <a key={l.label} href={l.href}>{l.label}</a>
              )
            )}
          </nav>

          <div className="header-actions">
            <form className="search" role="search" onSubmit={submit}>
              <label className="sr-only" htmlFor="q-top">{"دوّر على موديل أو ماركة"}</label>
              <input
                id="q-top"
                type="search"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder={"دوّر"}
                autoComplete="off"
              />
              <button type="submit" aria-label={"دوّر"}><SearchIcon /></button>
            </form>

            <Link className="bag" to="/cart" aria-label={`السلة، ${count} قطعة`}>
              <BagIcon />
              <span className="bag-label">{"السلة"}</span>
              {count > 0 && <span className="bag-count">{count}</span>}
            </Link>

            <button
              className="menu-btn"
              type="button"
              aria-expanded={open}
              aria-controls="nav-panel"
              onClick={() => setOpen((v) => !v)}
            >
              <span className="sr-only">{"القائمة"}</span>
              <span className="menu-bars" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div className="nav-panel" id="nav-panel">
          <nav aria-label={"القائمة على الموبايل"}>
            {LINKS.map((l) =>
              l.to ? (
                <Link key={l.label} to={l.to} onClick={() => setOpen(false)}>{l.label}</Link>
              ) : (
                <a key={l.label} href={l.href} onClick={() => setOpen(false)}>{l.label}</a>
              )
            )}
          </nav>
          <form className="search search-lg" role="search" onSubmit={submit}>
            <label className="sr-only" htmlFor="q-mob">{"دوّر على موديل أو ماركة"}</label>
            <input
              id="q-mob"
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder={"دوّر على موديل أو ماركة"}
              autoComplete="off"
            />
            <button type="submit" aria-label={"دوّر"}><SearchIcon /></button>
          </form>
          <div className="nav-panel-foot">
            <a href={waLink(`أهلاً ${SHOP.name}، عايز أطلب من الموقع.`)}>{"اطلب على واتساب"}</a>
            <a href={`tel:${SHOP.phoneIntl.replace(/[^\d+]/g, "")}`} className="ltr">{SHOP.phone}</a>
          </div>
        </div>
      )}
    </>
  );
}
