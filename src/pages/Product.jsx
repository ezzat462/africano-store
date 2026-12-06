import { useEffect, useRef, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { SHOP } from "../config/shop.js";
import { useCart } from "../context/CartContext.jsx";
import { useToast } from "../components/Toast.jsx";
import { brandOf, catName, colourName, demoNote, money, related, sizesOf, srcSet, stockOf, styleBlurb, styleBySlug, styleDetails, styleName, waLink } from "../lib/shop.js";
import ProductCard from "../components/ProductCard.jsx";
import NotFound from "./NotFound.jsx";

const APPAREL = [
  ["S", "96", "78", "66"],
  ["M", "100", "82", "68"],
  ["L", "104", "86", "70"],
  ["XL", "110", "92", "72"],
  ["XXL", "116", "98", "74"]
];
const SHOES = [
  ["40", "6", "25.0"],
  ["41", "7", "25.7"],
  ["42", "8", "26.3"],
  ["43", "9", "27.0"],
  ["44", "10", "27.7"],
  ["45", "11", "28.3"]
];

export default function Product() {
  const { slug } = useParams();
  const [params, setParams] = useSearchParams();
  const style = styleBySlug(slug);
  const cart = useCart();
  const toast = useToast();
  const guide = useRef(null);
  const imgRef = useRef(null);
  const buyRef = useRef(null);
  const [showBar, setShowBar] = useState(false);

  // بار الشراء الثابت: يطلع من تحت لما زرار الشراء يختفي فوق، ويختفي تاني
  // لما الفوتر يبان (عشان ميغطيش عليه).
  useEffect(() => {
    const onScroll = () => {
      const buy = buyRef.current?.getBoundingClientRect();
      const foot = document.querySelector("footer")?.getBoundingClientRect();
      // يطلع بدري: أول ما زرار الشراء يعدّي 60% من الشاشة، مش لما يختفي خالص.
      setShowBar(Boolean(buy && buy.bottom < window.innerHeight * 0.6 && (!foot || foot.top > window.innerHeight)));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const [size, setSize] = useState(params.get("size") ?? "");
  const [notifyValue, setNotifyValue] = useState("");
  const [notifyMsg, setNotifyMsg] = useState("");

  const colourSlug = params.get("colour");
  const colour =
    style?.colours.find((c) => c.slug === colourSlug) ?? style?.colours[0];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!style || !colour) return <NotFound />;

  const name = styleName(style);
  const cName = colourName(colour);
  const sizes = sizesOf(style);
  const anyOut = sizes.some((s) => stockOf(style, colour, s) === 0);
  const outSizes = sizes.filter((s) => stockOf(style, colour, s) === 0);
  const stock = size ? stockOf(style, colour, size) : 0;
  const canBuy = Boolean(size) && stock > 0;

  const pickColour = (c) => {
    setSize("");
    // Same page, only the colour changes: keep the scroll where it is.
    // Without preventScrollReset the router jumps back to the top on every
    // colour tap and the buyer has to scroll down to the swatches again.
    setParams({ colour: c.slug }, { preventScrollReset: true });
  };

  // الطيارة: نسخة من صورة المنتج بتطير لقايمة السلة في الهيدر. تجميلي فقط —
  // الإضافة للسلة بتحصل قبلها، وأي غلطة هنا مش بتأثر على الطلب.
  const flyToBag = (imgEl, buttonEl) => {
    try {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const bag = document.querySelector(".bag");
      if (!bag) return;
      const target = bag.getBoundingClientRect();
      const start = imgEl
        ? imgEl.getBoundingClientRect()
        : buttonEl.getBoundingClientRect();
      const cx = start.left + start.width / 2;
      const cy = start.top + start.height / 2;
      const tx = target.left + target.width / 2;
      const ty = target.top + target.height / 2;
      const clone = imgEl ? imgEl.cloneNode() : document.createElement("div");
      if (imgEl) {
        clone.src = imgEl.currentSrc || imgEl.src;
      } else {
        clone.style.background = "var(--gold)";
        clone.style.borderRadius = "12px";
      }
      Object.assign(clone.style, {
        position: "fixed",
        left: `${cx - start.width / 2}px`,
        top: `${cy - start.height / 2}px`,
        width: `${start.width}px`,
        height: `${start.height}px`,
        zIndex: 200,
        pointerEvents: "none",
        margin: 0,
        borderRadius: "12px",
        boxShadow: "0 18px 40px rgba(0, 0, 0, 0.45)",
        objectFit: "cover"
      });
      document.body.appendChild(clone);
      const midX = (cx + tx) / 2;
      const midY = Math.min(cy, ty) - 90;
      clone
        .animate(
          [
            { transform: "translate(0, 0) scale(1)", opacity: 1, offset: 0 },
            {
              transform: `translate(${midX - cx}px, ${midY - cy}px) scale(0.55)`,
              opacity: 0.95,
              offset: 0.55
            },
            {
              transform: `translate(${tx - cx}px, ${ty - cy}px) scale(0.12)`,
              opacity: 0,
              offset: 1
            }
          ],
          { duration: 950, easing: "cubic-bezier(0.45, 0, 0.2, 1)" }
        )
        .onfinish = () => {
          clone.remove();
          bag.classList.remove("bag--bump");
          void bag.offsetWidth;
          bag.classList.add("bag--bump");
          setTimeout(() => bag.classList.remove("bag--bump"), 450);
        };
    } catch {
      /* تجميلي فقط — الإضافة للسلة تمت بالفعل */
    }
  };

  const floatPlusOne = (buttonEl) => {
    try {
      if (!buttonEl || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const r = buttonEl.getBoundingClientRect();
      const pill = document.createElement("span");
      pill.textContent = "+1";
      Object.assign(pill.style, {
        position: "fixed",
        left: `${r.left + r.width / 2 - 14}px`,
        top: `${r.top - 8}px`,
        zIndex: 200,
        pointerEvents: "none",
        background: "var(--gold)",
        color: "#0B0B0C",
        fontSize: "13px",
        fontWeight: 700,
        padding: "3px 9px",
        borderRadius: "999px"
      });
      document.body.appendChild(pill);
      pill
        .animate(
          [
            { transform: "translateY(0)", opacity: 1 },
            { transform: "translateY(-46px)", opacity: 0 }
          ],
          { duration: 800, easing: "ease-out" }
        )
        .onfinish = () => pill.remove();
    } catch {
      /* تجميلي فقط */
    }
  };

  const addToBag = (e) => {
    cart.add({ style: style.slug, colour: colour.slug, size, qty: 1 });
    toast(`اتضاف للسلة — ${cName} / ${size}`, { label: "روح للسلة", to: "/cart" });
    const btn = e?.currentTarget;
    if (btn) {
      flyToBag(imgRef.current, btn);
      floatPlusOne(btn);
      try {
        btn.animate(
          [{ transform: "scale(1)" }, { transform: "scale(0.96)" }, { transform: "scale(1)" }],
          { duration: 220, easing: "ease-out" }
        );
      } catch {
        /* تجميلي فقط */
      }
    }
  };

  const notify = (e) => {
    e.preventDefault();
    const value = notifyValue.trim();
    if (value.replace(/\D/g, "").length < 8 && !value.includes("@")) {
      setNotifyMsg("اكتب رقم موبايل أو إيميل عشان المحل يقدر يوصلك.");
      return;
    }
    try {
      const key = `notify:${SHOP.name.toLowerCase()}`;
      const all = JSON.parse(localStorage.getItem(key) ?? "[]");
      all.push({
        style: style.slug,
        colour: colour.slug,
        sizes: outSizes,
        contact: value,
        at: new Date().toISOString()
      });
      localStorage.setItem(key, JSON.stringify(all));
    } catch {
      /* storage blocked: the confirmation still shows */
    }
    setNotifyMsg(
      `اتسجّل. هنبعتلك أول ما ${cName} يرجع${outSizes.length ? ` (${outSizes.join(" · ")})` : ""}.`
    );
    setNotifyValue("");
  };

  const waText = `أهلاً ${SHOP.name}، عايز ${name} بلون ${cName}${size ? `، مقاس ${size}` : ""}. متاح؟`;

  return (
    <>
      <div className="wrap">
        <nav className="crumbs" aria-label={"الرئيسية"}>
          <Link to="/">{"الرئيسية"}</Link>
          <span aria-hidden="true">/</span>
          <Link to={`/shop?category=${style.category}`}>{catName(style.category)}</Link>
          <span aria-hidden="true">/</span>
          <span>{name}</span>
        </nav>
      </div>

      <div className="wrap pdp">
        <div className="pdp-gallery">
          <div className="pdp-main">
            <img
              ref={imgRef}
              src={colour.image}
              srcSet={srcSet(colour.image)}
              sizes="(max-width: 960px) 92vw, 46vw"
              alt={`${brandOf(style)} ${name} — ${cName}`}
              width="900"
              height="900"
            />
          </div>
          <div className="pdp-thumbs" role="group" aria-label={"الألوان"}>
            {style.colours.map((c) => (
              <button
                key={c.slug}
                type="button"
                className={`thumb${c.slug === colour.slug ? " is-on" : ""}`}
                aria-pressed={c.slug === colour.slug}
                aria-label={colourName(c)}
                onClick={() => pickColour(c)}
              >
                <img src={c.image} alt="" width="80" height="80" loading="lazy" />
              </button>
            ))}
          </div>
        </div>

        <div className="pdp-info">
          <p className="pdp-brand ltr">{brandOf(style)}</p>
          <h1>{name}</h1>
          <p className="pdp-price">{money(style.price)}</p>
          <p className="pdp-blurb">{styleBlurb(style)}</p>

          <div className="opt">
            <div className="opt-head">
              <span>{"اللون"}</span>
              <strong>{cName}</strong>
            </div>
            <div className="sizes" role="group" aria-label={"اللون"}>
              {style.colours.map((c) => (
                <button
                  key={c.slug}
                  type="button"
                  className={`swatch swatch-lg${c.slug === colour.slug ? " is-on" : ""}`}
                  style={{ "--sw": c.hex }}
                  aria-pressed={c.slug === colour.slug}
                  aria-label={colourName(c)}
                  onClick={() => pickColour(c)}
                >
                  <span />
                </button>
              ))}
            </div>
          </div>

          <div className="opt">
            <div className="opt-head">
              <span>{"المقاس"}</span>
              <button
                className="link-btn"
                type="button"
                onClick={() => guide.current?.showModal()}
              >
                {"دليل المقاسات"}
              </button>
            </div>
            <div className="sizes" role="group" aria-label={"المقاس"}>
              {sizes.map((s) => {
                const out = stockOf(style, colour, s) === 0;
                return (
                  <button
                    key={s}
                    type="button"
                    className={`size${s === size ? " is-on" : ""}`}
                    aria-pressed={s === size}
                    disabled={out}
                    aria-disabled={out}
                    title={out ? `خلص في ${cName} / ${s}` : undefined}
                    onClick={() => setSize(s)}
                  >
                    <span className="ltr">{s}</span>
                    {out && <span className="sr-only"> ({"خلص"})</span>}
                  </button>
                );
              })}
            </div>
            <p className={`pdp-stock${size && stock === 0 ? " is-out" : ""}`} aria-live="polite">
              {!size
                ? "اختار مقاسك"
                : stock > 0
                ? stock <= 2
                  ? `باقي ${stock} بس في ${cName} / ${size}`
                  : `متاح — ${cName} / ${size}`
                : `خلص في ${cName} / ${size}`}
            </p>
          </div>

          {anyOut && (
            <div className="notify">
              <h2>{"نبّهني"}</h2>
              <p>{"المقاسات المشطوبة خلصت دلوقتي. سيب رقم أو إيميل وهنبعتلك أول ما مقاسك يوصل."}</p>
              <form onSubmit={notify}>
                <label className="sr-only" htmlFor="notify-contact">{"رقم موبايل أو إيميل"}</label>
                <input
                  id="notify-contact"
                  value={notifyValue}
                  onChange={(e) => setNotifyValue(e.target.value)}
                  placeholder={"رقم موبايل أو إيميل"}
                  autoComplete="tel"
                />
                <button className="btn btn-ghost" type="submit">{"نبّهني"}</button>
              </form>
              <p className="notify-msg" aria-live="polite">{notifyMsg}</p>
              {SHOP.demoData && <p className="demo-tag">{demoNote()}</p>}
            </div>
          )}

          <div className="pdp-buy" ref={buyRef}>
            <button
              className="btn btn-gold w-full"
              type="button"
              disabled={!canBuy}
              onClick={(e) => addToBag(e)}
            >
              {!size
                ? "اختار مقاس"
                : stock === 0
                ? `خلص — ${cName} / ${size}`
                : `ضيف للسلة — ${cName} / ${size}`}
            </button>
            <a
              className="btn btn-ghost w-full"
              href={waLink(waText)}
              target="_blank"
              rel="noopener noreferrer"
            >
              {"اسأل على واتساب"}
            </a>
          </div>

          <p className="pdp-meta">{"الدفع عند الاستلام · استلم من المحل · الشحن بيتظبط على واتساب"}</p>

          <div className="accordion">
            <details open>
              <summary>{"التفاصيل"}</summary>
              <ul>{styleDetails(style).map((d) => <li key={d}>{d}</li>)}</ul>
            </details>
            <details>
              <summary>{"المقاس والقصّة"}</summary>
              <ul>
                <li>{"من S لـ XXL في الهدوم، ومن 40 لـ 45 في السنيكرز."}</li>
                <li>{"بين مقاسين؟ خد الأكبر في الجاكيتات والهوديز."}</li>
                <li>{"المقاسات في الدليل تقريبية. كلّمنا ونقيسلك القطعة اللي عايزها."}</li>
              </ul>
            </details>
            <details>
              <summary>{"الشحن والاسترجاع"}</summary>
              <ul>
                <li>{"الشحن بيتظبط على واتساب بعد ما المحل يأكد الطلب والعنوان."}</li>
                <li>{"اتأكد من القطعة أول ما توصل. لو فيه حاجة غلط، كلّمنا نفس اليوم."}</li>
                <li>{"الاسترجاع بيتأكد مع كل طلب قبل ما يتبعت."}</li>
              </ul>
            </details>
          </div>
        </div>
      </div>

      <section className="sec wrap sec-tight">
        <div className="sec-head">
          <div>
            <span className="sec-label">{"زي ده كمان"}</span>
            <h2 className="sec-title">{"نفس الاستاند"}</h2>
          </div>
          <Link className="link-arrow" to="/shop">{"شوف الكل"} <span aria-hidden="true">→</span></Link>
        </div>
        <div className="grid grid-3">
          {related(style).map((s) => <ProductCard key={s.slug} style={s} />)}
        </div>
      </section>

      <dialog ref={guide} aria-labelledby="size-guide-title">
        <div className="dialog-head">
          <h2 id="size-guide-title">{"دليل المقاسات"}</h2>
          <button
            className="dialog-close"
            type="button"
            aria-label={"اقفل"}
            onClick={() => guide.current?.close()}
          >
            ✕
          </button>
        </div>
        <table className="size-table">
          <caption className="sr-only">{"مقاسات الهدوم بالسنتيمتر"}</caption>
          <thead>
            <tr>
              <th scope="col">{"المقاس"}</th>
              <th scope="col">{"الصدر"}</th>
              <th scope="col">{"الوسط"}</th>
              <th scope="col">{"الطول"}</th>
            </tr>
          </thead>
          <tbody>
            {APPAREL.map(([s, chest, waist, length]) => (
              <tr key={s}><th scope="row">{s}</th><td>{chest}</td><td>{waist}</td><td>{length}</td></tr>
            ))}
          </tbody>
        </table>
        <table className="size-table" style={{ marginTop: 22 }}>
          <caption className="sr-only">{"مقاسات السنيكرز"}</caption>
          <thead>
            <tr>
              <th scope="col">{"EU"}</th>
              <th scope="col">{"UK"}</th>
              <th scope="col">{"القدم (سم)"}</th>
            </tr>
          </thead>
          <tbody>
            {SHOES.map(([eu, uk, cm]) => (
              <tr key={eu}><th scope="row">{eu}</th><td>{uk}</td><td>{cm}</td></tr>
            ))}
          </tbody>
        </table>
        <p className="dialog-note">{"مقاسات تقريبية بالسنتيمتر، كل قطعة متقاسة مسطّحة. كلّم المحل على واتساب ونقيسلك القطعة نفسها."}</p>
      </dialog>

      <div className={`buybar${showBar ? " is-on" : ""}`} aria-hidden={!showBar}>
        <img src={colour.image} alt="" width="48" height="48" />
        <div className="buybar-info">
          <strong>{name}</strong>
          <span>{`${cName} · ${money(style.price)}`}</span>
        </div>
        <button
          className="btn btn-gold buybar-btn"
          type="button"
          tabIndex={showBar ? 0 : -1}
          onClick={(e) => {
            if (!size) {
              document.querySelector('[aria-label="المقاس"]')?.scrollIntoView({ behavior: "smooth", block: "center" });
              return;
            }
            addToBag(e);
          }}
        >
          {size ? "ضيف للسلة" : "اختار مقاس"}
        </button>
      </div>
    </>
  );
}
