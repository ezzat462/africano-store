import { useState } from "react";
import { Link } from "react-router-dom";
import { SHOP } from "../config/shop.js";
import { useCart } from "../context/CartContext.jsx";
import { colourName, demoNote, money, styleName, variantLabel, waLink } from "../lib/shop.js";

const GOVERNORATES = [
  "القاهرة", "الجيزة", "الإسكندرية", "القليوبية", "الدقهلية", "الشرقية", "الغربية",
  "المنوفية", "البحيرة", "كفر الشيخ", "دمياط", "بورسعيد", "الإسماعيلية", "السويس",
  "شمال سيناء", "جنوب سيناء", "الفيوم", "بني سويف", "المنيا", "أسيوط", "سوهاج",
  "قنا", "الأقصر", "أسوان", "البحر الأحمر", "الوادي الجديد", "مطروح"
];

const EMPTY = { name: "", phone: "", gov: "", city: "", address: "", notes: "" };

export default function Checkout() {
  const cart = useCart();
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [order, setOrder] = useState(null);
  const [copied, setCopied] = useState(false);

  const set = (field) => (e) => {
    setForm((f) => ({ ...f, [field]: e.target.value }));
    setErrors((x) => ({ ...x, [field]: undefined }));
  };

  const validate = () => {
    const next = {};
    if (form.name.trim().length < 2) next.name = "اكتب اسمك بالكامل.";
    const digits = form.phone.replace(/\D/g, "");
    if (!/^(20)?0?1[0125]\d{8}$/.test(digits)) next.phone = "محتاجين رقم موبايل للتسليم زي 010 1234 5678.";
    if (!form.gov) next.gov = "اختار المحافظة.";
    if (form.address.trim().length < 8) next.address = "اكتب الشارع ورقم العمارة والشقة عشان المندوب يوصلك.";
    return next;
  };

  const submit = (e) => {
    e.preventDefault();
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length) {
      const first = document.getElementById(Object.keys(next)[0]);
      first?.focus();
      return;
    }

    const ref = `${SHOP.name.slice(0, 2).toUpperCase()}-${Date.now()
      .toString(36)
      .slice(-4)
      .toUpperCase()}`;

    const body = [
      `طلب جديد — ${SHOP.name}`,
      `رقم الطلب: ${ref}`,
      "",
      ...cart.lines.map(
        (l, i) =>
          `${i + 1}) ${styleName(l.style)} — ${variantLabel(colourName(l.colour), l.size)} × ${l.qty} — ${money(l.line)}`
      ),
      "",
      `الإجمالي: ${money(cart.total)}`,
      "الدفع: كاش عند الاستلام",
      "",
      `الاسم: ${form.name.trim()}`,
      `التليفون: ${form.phone.trim()}`,
      `المحافظة: ${form.gov}`,
      `العنوان: ${[form.address.trim(), form.city.trim()].filter(Boolean).join(", ")}`,
      ...(form.notes.trim() ? [`ملاحظات: ${form.notes.trim()}`] : []),
      "",
      `اتبعت من موقع ${SHOP.name}.`
    ].join("\n");

    setOrder({ ref, text: body });
    window.open(waLink(body), "_blank", "noopener");
  };

  const copy = async () => {
    if (!order) return;
    try {
      await navigator.clipboard.writeText(order.text);
    } catch {
      const el = document.getElementById("order-text");
      el?.select();
      document.execCommand?.("copy");
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  if (!cart.lines.length && !order) {
    return (
      <>
        <div className="wrap page-head">
          <nav className="crumbs" aria-label={"إتمام الطلب"}>
            <Link to="/">{"الرئيسية"}</Link>
            <span aria-hidden="true">/</span>
            <span>{"إتمام الطلب"}</span>
          </nav>
          <h1 className="page-title">{"إتمام الطلب"}</h1>
        </div>
        <div className="wrap">
          <div className="empty">
            <h2>{"مفيش حاجة تخلصها"}</h2>
            <p>{"سلتك فاضية. اختار حاجة من الاستاند الأول."}</p>
            <Link className="btn btn-gold" to="/shop">{"شوف كل حاجة"}</Link>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <div className="wrap page-head">
        <nav className="crumbs" aria-label={"إتمام الطلب"}>
          <Link to="/">{"الرئيسية"}</Link>
          <span aria-hidden="true">/</span>
          <Link to="/cart">{"السلة"}</Link>
          <span aria-hidden="true">/</span>
          <span>{"إتمام الطلب"}</span>
        </nav>
        <h1 className="page-title">{"إتمام الطلب"}</h1>
        <p className="page-sub">{"كاش عند الاستلام. مفيش كارت ومفيش حساب. ابعت الطلب والمحل يأكد الإجمالي على واتساب."}</p>
      </div>

      <div className="wrap co-layout">
        <div>
          <form onSubmit={submit} noValidate>
            <div className="co-block">
              <h2>{"بيانات التسليم"}</h2>

              <div className="two-col">
                <div className="field">
                  <label htmlFor="name">{"الاسم بالكامل"}</label>
                  <input
                    id="name"
                    value={form.name}
                    onChange={set("name")}
                    aria-invalid={Boolean(errors.name)}
                    autoComplete="name"
                  />
                  {errors.name && <p className="field-error">{errors.name}</p>}
                </div>
                <div className="field">
                  <label htmlFor="phone">{"رقم الموبايل"}</label>
                  <input
                    id="phone"
                    value={form.phone}
                    onChange={set("phone")}
                    aria-invalid={Boolean(errors.phone)}
                    inputMode="tel"
                    autoComplete="tel"
                    placeholder="010 1234 5678"
                    className="ltr"
                  />
                  {errors.phone && <p className="field-error">{errors.phone}</p>}
                </div>
              </div>

              <div className="two-col">
                <div className="field">
                  <label htmlFor="gov">{"المحافظة"}</label>
                  <select
                    id="gov"
                    value={form.gov}
                    onChange={set("gov")}
                    aria-invalid={Boolean(errors.gov)}
                  >
                    <option value="">{"اختار"}</option>
                    {GOVERNORATES.map((g) => <option key={g} value={g}>{g}</option>)}
                  </select>
                  {errors.gov && <p className="field-error">{errors.gov}</p>}
                </div>
                <div className="field">
                  <label htmlFor="city">{"المدينة أو المنطقة"}</label>
                  <input
                    id="city"
                    value={form.city}
                    onChange={set("city")}
                    autoComplete="address-level2"
                    placeholder="منشأة القناطر"
                  />
                </div>
              </div>

              <div className="field">
                <label htmlFor="address">{"الشارع، العمارة، الشقة"}</label>
                <textarea
                  id="address"
                  value={form.address}
                  onChange={set("address")}
                  aria-invalid={Boolean(errors.address)}
                  autoComplete="street-address"
                  placeholder={"الشارع ورقم العمارة والدور والشقة، وأي علامة تساعد المندوب"}
                />
                {errors.address && <p className="field-error">{errors.address}</p>}
              </div>

              <div className="field">
                <label htmlFor="notes">{"ملاحظات للمحل (اختياري)"}</label>
                <textarea
                  id="notes"
                  value={form.notes}
                  onChange={set("notes")}
                  placeholder={"أي حاجة محتاجين نعرفها عن المقاس أو التسليم"}
                />
              </div>
            </div>

            <div className="co-block" style={{ marginTop: 16 }}>
              <h2>{"الدفع"}</h2>
              <div className="pay-option" style={{ borderColor: "var(--gold)", background: "rgba(233,184,36,.06)" }}>
                <span aria-hidden="true" style={{ color: "var(--gold)", fontSize: 15, lineHeight: 1.2 }}>✓</span>
                <div>
                  <strong>{"كاش عند الاستلام"}</strong>
                  <p className="summary-note">{"تدفع للمندوب وقت التسليم، أو في المحل وقت الاستلام."}</p>
                </div>
              </div>
              <p className="summary-note">{"طلبك هيفتح في واتساب كرسالة للمحل، مكتوب فيها كل قطعة ولونها ومقاسها والإجمالي. مفيش أي مبلغ بيتخصم هنا."}</p>
              {SHOP.demoData && <p className="demo-tag">{demoNote()}</p>}
            </div>

            <button className="btn btn-gold w-full" type="submit" style={{ marginTop: 18 }}>
              {"ابعت الطلب على واتساب"}
            </button>
          </form>

          {order && (
            <div className="order-done">
              <h2>{"الطلب جاهز يتبعت"}</h2>
              <p>{"واتساب المفروض يكون فتح والطلب جواه. ابعت الرسالة والمحل هيأكدلك السعر والشحن ويوم الوصول."}</p>
              <p className="ref">{`طلب رقم ${order.ref}`}</p>
              <label className="sr-only" htmlFor="order-text">{"نص الطلب"}</label>
              <textarea id="order-text" readOnly value={order.text} />
              <button className="btn btn-ghost" type="button" onClick={copy}>
                {copied ? "اتنسخ" : "انسخ الطلب"}
              </button>
              <Link className="btn btn-ghost" to="/shop">{"اطلب حاجة تانية"}</Link>
            </div>
          )}
        </div>

        <aside className="summary" aria-label={"طلبك"}>
          <h2>{"طلبك"}</h2>
          <ul>
            {cart.lines.map((l) => (
              <li key={l.key}>
                <span className="s-name">
                  {styleName(l.style)}
                  <small>{variantLabel(colourName(l.colour), l.size)} · ×{l.qty}</small>
                </span>
                <span>{money(l.line)}</span>
              </li>
            ))}
          </ul>
          <div className="summary-row">
            <span>{"الإجمالي"}</span>
            <strong>{money(cart.total)}</strong>
          </div>
          <p className="summary-note">{"الشحن بيتحدد من المحل على واتساب حسب المحافظة. مفيش أي مبلغ بيتضاف هنا."}</p>
          <div className="summary-row">
            <span>{"الإجمالي"}</span>
            <strong>{money(cart.total)}</strong>
          </div>
          <Link className="btn btn-ghost w-full" to="/cart" style={{ marginTop: 16 }}>
            {"عدّل السلة"}
          </Link>
        </aside>
      </div>
    </>
  );
}
