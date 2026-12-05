import { SHOP } from "../config/shop.js";
import { CATEGORIES, SIZE_SETS, STYLES, STYLES_BY_SLUG } from "../data/catalog.js";
import { CATEGORY_COPY, COLOUR_COPY, STYLE_COPY } from "../data/copy.js";

const AR_NUM = new Intl.NumberFormat("ar-EG-u-nu-latn", { maximumFractionDigits: 0 });

/** Egyptian shops write the pound after the number: 1,100 ج.م. */
export const money = (n) => `${AR_NUM.format(n)} ج.م`;

export const brandOf = (style) => style.brand || SHOP.name;

/** The demo notice, in the active language. */
export const demoNote = () => SHOP.demoNoteAr;

export const catName = (slug) =>
  CATEGORY_COPY[slug]?.name ??
  CATEGORIES.find((c) => c.slug === slug)?.name ??
  slug;

export const catNote = (slug) =>
  CATEGORY_COPY[slug]?.note ??
  CATEGORIES.find((c) => c.slug === slug)?.note ??
  "";

/** Product copy in the active language; brands and SKUs never translate. */
export const styleName = (style) => STYLE_COPY[style.slug]?.name ?? style.name;

export const styleBlurb = (style) => STYLE_COPY[style.slug]?.blurb ?? style.blurb;

export const styleDetails = (style) => STYLE_COPY[style.slug]?.details ?? style.details;

export const colourName = (colour) => COLOUR_COPY[colour.slug] ?? colour.name;

export const sizesOf = (style) => SIZE_SETS[style.sizes] ?? SIZE_SETS.apparel;

export const stockOf = (style, colour, size) => colour?.stock?.[size] ?? 0;

export const totalStock = (style) =>
  style.colours.reduce(
    (sum, c) => sum + Object.values(c.stock).reduce((a, b) => a + b, 0),
    0
  );

export const swapsImages = (style) =>
  new Set(style.colours.map((c) => c.image)).size > 1;

export const styleBySlug = (slug) => STYLES_BY_SLUG[slug];

export const waLink = (text) =>
  `https://wa.me/${SHOP.whatsapp}${
    text ? `?text=${encodeURIComponent(text)}` : ""
  }`;

/** "أسود · مقاس L" / "Black · Size L", never a dangling separator. */
export const variantLabel = (colour, size) =>
  [colour, size ? `مقاس ${size}` : ""].filter(Boolean).join(" · ");

export const colourCount = (style) =>
  `${style.colours.length} ${style.colours.length > 2 ? "ألوان" : "لون"}`;

export const featured = (n = 8) => {
  const picks = STYLES.filter((s) => s.featured).slice(0, n);
  if (picks.length < n) {
    [...STYLES]
      .sort((a, b) => b.added - a.added)
      .forEach((s) => {
        if (picks.length < n && !picks.includes(s)) picks.push(s);
      });
  }
  return picks;
};

export const related = (style, n = 3) => {
  const same = STYLES.filter(
    (s) => s.category === style.category && s.slug !== style.slug
  ).slice(0, n);
  if (same.length < n) {
    STYLES.forEach((s) => {
      if (s.slug !== style.slug && !same.includes(s) && same.length < n) same.push(s);
    });
  }
  return same;
};

/** 400w variant generated at build time alongside every photo. */
export const srcSet = (src) => `${src.replace(/\.jpg$/, "-400.jpg")} 400w, ${src} 900w`;
