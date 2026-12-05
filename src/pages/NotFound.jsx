import { Link } from "react-router-dom";
import { SHOP } from "../config/shop.js";

export default function NotFound() {
  return (
    <div className="wrap page-head">
      <nav className="crumbs" aria-label={"مش موجودة"}>
        <Link to="/">{"الرئيسية"}</Link>
        <span aria-hidden="true">/</span>
        <span>{"مش موجودة"}</span>
      </nav>
      <h1 className="page-title">{"الصفحة دي مش على الاستاند"}</h1>
      <p className="page-sub">{"يمكن اللينك قديم، أو القطعة خلصت واتشالت."}</p>
      <p style={{ marginTop: 22 }}>
        <Link className="btn btn-gold" to="/shop">{"شوف كل حاجة"}</Link>
      </p>
      <p className="demo-tag" style={{ marginTop: 18 }}>
        {SHOP.name} — {SHOP.address.line1}
      </p>
    </div>
  );
}
