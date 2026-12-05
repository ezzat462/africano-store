import { Link } from "react-router-dom";
import { SHOP } from "../config/shop.js";
import { CATEGORIES } from "../data/catalog.js";
import { catName, demoNote, waLink } from "../lib/shop.js";

export default function Footer() {
  const addr = SHOP.addressAr;
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <span className="footer-logo">
            <img src={SHOP.logo} alt={SHOP.logoAlt} width="68" height="68" loading="lazy" />
          </span>
          <p className="footer-tag">{"شكلك،"} {"وثقتك في نفسك."}</p>
          <p className="footer-small">
            {addr.line1}
            <br />
            {addr.line2}
            <br />
            {"مفتوح كل يوم"}
          </p>
        </div>

        <div>
          <h2 className="footer-h">{"اتفرج"}</h2>
          <ul>
            {CATEGORIES.map((c) => (
              <li key={c.slug}>
                <Link to={`/shop?category=${c.slug}`}>{catName(c.slug)}</Link>
              </li>
            ))}
            <li><Link to="/shop">{"كل حاجة"}</Link></li>
          </ul>
        </div>

        <div>
          <h2 className="footer-h">{"مساعدة"}</h2>
          <ul>
            <li><Link to="/cart">{"السلة"}</Link></li>
            <li><Link to="/checkout">{"إتمام الطلب"}</Link></li>
            <li><a href="/#size-guide-note">{"المقاسات"}</a></li>
            <li><a href={waLink(`أهلاً ${SHOP.name}، عايز أطلب من الموقع.`)}>{"اطلب على واتساب"}</a></li>
          </ul>
        </div>

        <div>
          <h2 className="footer-h">{"تلاقينا"}</h2>
          <ul>
            <li><a href={SHOP.mapsUrl} target="_blank" rel="noopener noreferrer">{"اللوكيشن"}</a></li>
            <li><a href={`tel:${SHOP.phoneIntl.replace(/[^\d+]/g, "")}`} className="ltr">{SHOP.phone}</a></li>
            <li><a href={`https://instagram.com/${SHOP.instagram}`} className="ltr">@{SHOP.instagram}</a></li>
            <li><a href={SHOP.facebookUrl} target="_blank" rel="noopener noreferrer">{"فيسبوك · Africano.a"}</a></li>
            <li><a href={`mailto:${SHOP.email}`} className="ltr">{SHOP.email}</a></li>
          </ul>
        </div>
      </div>

      <div className="footer-bar">
        <p>{`© ${year} ${SHOP.name}. كل الحقوق محفوظة.`}</p>
        {SHOP.demoData && <p className="footer-demo">{demoNote()}</p>}
      </div>
    </footer>
  );
}
