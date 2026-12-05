import { useState } from "react";
import { Link } from "react-router-dom";
import {
  brandOf,
  colourCount,
  colourName,
  money,
  srcSet,
  styleName,
  swapsImages,
  totalStock
} from "../lib/shop.js";

export default function ProductCard({ style }) {
  const [colour, setColour] = useState(style.colours[0]);
  const href = `/product/${style.slug}?colour=${colour.slug}`;
  const soldOut = totalStock(style) === 0;

  return (
    <article className="card">
      <Link className="card-media" to={href} tabIndex={-1} aria-hidden="true">
        <img
          src={colour.image}
          srcSet={srcSet(colour.image)}
          sizes="(max-width: 760px) 50vw, (max-width: 1180px) 33vw, 25vw"
          alt=""
          width="720"
          height="720"
          loading="lazy"
          decoding="async"
        />
        {style.isNew && <span className="card-flag">{"جديد"}</span>}
        {soldOut && <span className="card-flag is-sold">{"خلص"}</span>}
      </Link>

      <div className="card-body">
        <p className="card-brand ltr">{brandOf(style)}</p>
        <h3 className="card-name">
          <Link to={href}>{styleName(style)}</Link>
        </h3>

        <div className="card-swatches" role="group" aria-label={styleName(style)}>
          {swapsImages(style) &&
            style.colours.map((c) => (
              <button
                key={c.slug}
                type="button"
                className={`swatch${c.slug === colour.slug ? " is-on" : ""}`}
                style={{ "--sw": c.hex }}
                aria-pressed={c.slug === colour.slug}
                aria-label={colourName(c)}
                onClick={() => setColour(c)}
              >
                <span />
              </button>
            ))}
          {!swapsImages(style) &&
            style.colours.length > 1 &&
            style.colours.map((c) => (
              <span
                key={c.slug}
                className="swatch is-static"
                style={{ "--sw": c.hex }}
                title={colourName(c)}
              />
            ))}
        </div>

        <div className="card-foot">
          <span className="card-price">{money(style.price)}</span>
          <span className="card-count">{colourCount(style)}</span>
        </div>
      </div>
    </article>
  );
}
