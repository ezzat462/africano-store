import { Link } from "react-router-dom";
import { SHOP } from "../config/shop.js";
import { BRAND_STRIP, CATEGORIES } from "../data/catalog.js";
import { RAIL_CAPTIONS } from "../data/copy.js";
import { catName, catNote, demoNote, featured, waLink } from "../lib/shop.js";
import ProductCard from "../components/ProductCard.jsx";
import VideoBlock from "../components/VideoBlock.jsx";

const RAIL = [
  { src: "/assets/look-black.jpg", alt: "Black jacket, beige trousers and white sneakers on the rail", title: "Black on beige", sub: "Jacket · chino · sneakers", w: 896, h: 1200 },
  { src: "/assets/look-burgundy.jpg", alt: "Burgundy jacket, white trousers and tan loafers on the rail", title: "Burgundy, white", sub: "Jacket · trousers · loafers", w: 896, h: 1200 },
  { src: "/assets/look-green.jpg", alt: "Dark green jacket, light jeans and black sneakers on the rail", title: "Green, light denim", sub: "Jacket · jeans · sneakers", w: 896, h: 1200 },
  { src: "/assets/shirts-rail.jpg", alt: "Five shirts hanging on the rail under the gold sign", title: "The shirt rail", sub: "Five colourways, one cut", w: 825, h: 1100 },
  { src: "/assets/knit-halfzip.jpg", alt: "Three ribbed half-zip knits on the rail", title: "Half-zip knits", sub: "Teal · cream · black", w: 880, h: 1100 },
  { src: "/assets/knit-crewfine.jpg", alt: "Three crew neck knits in camel, navy and burgundy", title: "Crew necks", sub: "Camel · navy · burgundy", w: 880, h: 1100 },
  { src: "/assets/gunt-hoodie.jpg", alt: "G.U.N.T hoodies in white, brown and black on a wooden table", title: "G.U.N.T hoodies", sub: "Three colourways on the table", w: 1100, h: 825 },
  { src: "/assets/neon-sign.jpg", alt: "Calvin Klein underwear stacked under the neon shop sign", title: "Under the neon", sub: "Calvin Klein, stacked", w: 1100, h: 950 }
];

const TICKER = [
  "الدفع عند الاستلام",
  "استلم من المحل",
  "الشحن بيتظبط على واتساب",
  "مقاسات من S لـ XXL",
  "سنيكرز من 40 لـ 45",
  "مفتوح كل يوم"
];

export default function Home() {
  const picks = featured(8);
  const brands = [...BRAND_STRIP, SHOP.name];

  return (
    <>
      <section className="hero-full">
        <img
          className="hero-bg"
          src="/assets/hero-interior.jpg"
          alt="استاند هوديز بالأسود والرمادي والكريمي والأصفر، ترابيزة سويت شيرت مطبّق، سنيكر أبيض على الرف، واللوحة الذهبية على الحيطة"
          width="720"
          height="1280"
          fetchPriority="high"
        />
        <div className="hero-scrim" aria-hidden="true" />
        <div className="hero-grain" aria-hidden="true" />
        <div className="hero-inner">
          <h1>
            <span className="hero-line">{"شكلك،"}</span>
            <em className="hero-line">{"وثقتك في نفسك."}</em>
          </h1>
          <p className="lede">{"رجالي كاجوال وكلاسيك، بنختار كل قطعة بإيدينا. جاكيتات وتريكو وسنيكرز من براندات بتفرق."}</p>
          <div className="hero-cta">
            <Link className="btn btn-gold" to="/shop?sort=new">{"تسوق الآن"}</Link>
            <a className="btn btn-ghost" href={waLink(`أهلاً ${SHOP.name}، عايز أطلب من الموقع.`)}>
              {"اطلب على واتساب"}
            </a>
          </div>
          <ul className="hero-facts">
            <li>{`${SHOP.followers.replace(/K$/i, "")} ألف متابع على فيسبوك`}</li>
            <li>{"الدفع عند الاستلام"}</li>
            <li>{"مفتوح كل يوم"}</li>
          </ul>
        </div>
      </section>

      <p className="hero-credit wrap">تشكيلة الاستاند · صورة تعبيرية</p>

      <div className="brand-strip" aria-label={"الماركات في المحل"}>
        <div className="marquee">
          <div className="marquee-track" aria-hidden="true">
            {[...brands, ...brands].map((b, i) => (
              <span className="brand-item ltr" key={`${b}-${i}`}>{b}</span>
            ))}
          </div>
          <span className="sr-only">{`الماركات المتاحة: ${brands.join(", ")}`}</span>
        </div>
      </div>

      <div className="ticker" aria-hidden="true">
        <div className="ticker-track">
          {[...TICKER, ...TICKER].map((t, i) => (
            <span className="ticker-item" key={i}>{t}</span>
          ))}
        </div>
      </div>

      <section className="sec wrap" id="categories">
        <div className="sec-head">
          <div>
            <span className="sec-label">{"01 — الأقسام"}</span>
            <h2 className="sec-title">{"اتفرج بالقسم"}</h2>
          </div>
          <Link className="link-arrow" to="/shop">{"كل حاجة في المحل"} <span aria-hidden="true">→</span></Link>
        </div>
        <div className="cat-grid">
          {CATEGORIES.map((c) => (
            <Link className="cat" to={`/shop?category=${c.slug}`} key={c.slug}>
              <span className="cat-media">
                <img src={c.image} alt="" width="240" height="240" loading="lazy" />
              </span>
              <span className="cat-body">
                <span className="cat-name">{catName(c.slug)}</span>
                <span className="cat-note">{catNote(c.slug)}</span>
              </span>
              <span className="cat-arrow" aria-hidden="true">→</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="sec wrap sec-tight" id="new-in">
        <div className="sec-head">
          <div>
            <span className="sec-label">{"02 — الجديد"}</span>
            <h2 className="sec-title">{"وصل حديثًا على الاستاند"}</h2>
            <p className="sec-sub">{"كارت لكل موديل. دوس على اللون تشوفه، وبعدين اختار مقاسك من صفحة المنتج."}</p>
          </div>
          <Link className="link-arrow" to="/shop?sort=new">{"شوف الكل"} <span aria-hidden="true">→</span></Link>
        </div>
        <div className="grid">
          {picks.map((s) => <ProductCard key={s.slug} style={s} />)}
        </div>
      </section>

      <section className="sec wrap sec-tight" id="lookbook">
        <div className="sec-head">
          <div>
            <span className="sec-label">{"03 — اللوك بوك"}</span>
            <h2 className="sec-title">{"لوكات كاملة"}</h2>
            <p className="sec-sub">{"تنسيقات جاهزة تلبسها زي ما هي: جاكيت، بنطلون، سنيكرز، وكل حاجة بتكمّل التانية."}</p>
          </div>
        </div>
        <div className="rail">
          {RAIL.map((r) => {
            const arCap = RAIL_CAPTIONS[r.src];
            return (
              <figure className="rail-item" key={r.src}>
                <img
                  src={r.src}
                  alt={arCap?.alt ?? r.alt}
                  width={r.w}
                  height={r.h}
                  loading="lazy"
                />
                <figcaption className="rail-cap">
                  <b>{arCap?.title ?? r.title}</b>
                  {arCap?.sub ?? r.sub}
                </figcaption>
              </figure>
            );
          })}
        </div>
      </section>

      <section className="sec wrap" id="inside">
        <div className="video-block">
          <VideoBlock />
          <div className="video-copy">
            <span className="sec-label">{"04 — جوه المحل"}</span>
            <h2 className="sec-title">{"المحل من جوه"}</h2>
            <p className="lede">{"المحل في الجلاتمة، منشأة القناطر: استاندات جاكيتات وبالطو من الأول للآخر، حيطة تريكو، وحيطة جزمة فيها Nike و BOSS. تعالى بص بنفسك."}</p>
            <ul className="video-facts">
              <li>{"جاكيتات وبالطو لكل يوم وللمناسبات"}</li>
              <li>{"تريكو بكل الألوان اللي بتدور عليها"}</li>
              <li>{"سنيكرز Nike و BOSS وغيرهم"}</li>
              <li>{"مقاسات لكل الأجسام، من S لـ XXL"}</li>
            </ul>
            <div className="hero-cta">
              <a className="btn btn-gold" href={SHOP.mapsUrl} target="_blank" rel="noopener noreferrer">
                {"اللوكيشن"}
              </a>
              <a className="btn btn-ghost ltr" href={`tel:${SHOP.phoneIntl.replace(/[^\d+]/g, "")}`}>
                {SHOP.phone}
              </a>
            </div>
            <div className="video-stats">
              <div><b>{"18"}</b><span>{"موديل في المحل"}</span></div>
              <div><b>{"3.4 ألف"}</b><span>{"متابع على فيسبوك"}</span></div>
              <div><b>{"40–45"}</b><span>{"مقاسات السنيكرز"}</span></div>
            </div>
          </div>
        </div>
      </section>

      <section className="sec wrap sec-tight" id="visit">
        <div className="visit">
          <div>
            <span className="sec-label">{"05 — زورنا"}</span>
            <h2 className="sec-title">{"تعالى جربه"}</h2>
            <dl className="visit-list">
              <div>
                <dt>{"العنوان"}</dt>
                <dd>{SHOP.addressAr.line1}<br />{SHOP.addressAr.line2}</dd>
              </div>
              <div><dt>{"المواعيد"}</dt><dd>{"مفتوح كل يوم"}</dd></div>
              <div>
                <dt>{"التليفون"}</dt>
                <dd><a className="ltr" href={`tel:${SHOP.phoneIntl.replace(/[^\d+]/g, "")}`}>{SHOP.phone}</a></dd>
              </div>
              <div>
                <dt>{"إنستجرام"}</dt>
                <dd><a className="ltr" href={`https://instagram.com/${SHOP.instagram}`}>@{SHOP.instagram}</a></dd>
              </div>
              <div>
                <dt>{"فيسبوك"}</dt>
                <dd><a className="ltr" href={SHOP.facebookUrl} target="_blank" rel="noopener noreferrer">{"Africano.a"}</a></dd>
              </div>
              <div>
                <dt>{"الإيميل"}</dt>
                <dd><a className="ltr" href={`mailto:${SHOP.email}`}>{SHOP.email}</a></dd>
              </div>
            </dl>
            <p style={{ marginTop: 22 }}>
              <a className="link-arrow" href={SHOP.mapsUrl} target="_blank" rel="noopener noreferrer">
                {"اللوكيشن"} <span aria-hidden="true">→</span>
              </a>
            </p>
          </div>

          <div className="panel">
            <h3>{"اطلب على واتساب"}</h3>
            <p className="sec-sub">{"من غير ما تصوّر حاجة — الطلب بيتبعت من الموقع على واتساب على طول."}</p>
            <ol>
              <li><span>{"اختار القطعة ومقاسك من الموقع، وضيفها للسلة."}</span></li>
              <li><span>{"من السلة كمّل بياناتك، والموقع يجهّز رسالة الطلب ويفتح واتساب."}</span></li>
              <li><span>{"دوس إرسال، والمحل يأكد معاك. ادفع كاش عند الاستلام أو استلم من المحل."}</span></li>
            </ol>
            <p style={{ marginTop: 22 }}>
              <Link className="btn btn-gold w-full" to="/shop">
                {"ابدأ التسوق"}
              </Link>
            </p>
            {SHOP.demoData && <p className="demo-tag">{demoNote()}</p>}
          </div>
        </div>

        <div className="panel" id="size-guide-note" style={{ marginTop: 22 }}>
          <h3>{"معلومات تفيدك"}</h3>
          <div className="cat-grid" style={{ marginTop: 16 }}>
            <div>
              <p className="sec-label">{"المقاسات"}</p>
              <p className="sec-sub" style={{ marginTop: 0 }}>{"من S لـ XXL في الهدوم، ومن 40 لـ 45 في السنيكرز. دليل المقاسات موجود في كل صفحة منتج."}</p>
            </div>
            <div>
              <p className="sec-label">{"الدفع"}</p>
              <p className="sec-sub" style={{ marginTop: 0 }}>{"كاش عند الاستلام، أو ادفع في المحل وقت ما تستلم."}</p>
            </div>
            <div>
              <p className="sec-label">{"اللي خلص"}</p>
              <p className="sec-sub" style={{ marginTop: 0 }}>{"المقاسات اللي خلصت بتتعلم، ومش بتختفي. سيب رقمك وهنبعتلك."}</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
