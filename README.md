# Africano — store

A storefront built with Vite and React. Six routes, a real cart, no backend.
The shop name, logo, colours and contact details come from one config file.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # static build in dist/
npm run preview    # serve the build locally
```

Node 20.19+ or 22.12+.

## Rebranding: one file

`src/config/shop.js` holds the name, logo file, palette, phone, WhatsApp number,
Instagram, email, address and the `demoData` flag. Nothing else in the app
hard-codes the shop: the header, footer, page copy, WhatsApp links and the cart's
storage key all read from it.

To rebrand:

1. Edit `src/config/shop.js`.
2. Drop the new logo at the path in `logo` (it lives in `public/assets/`).
3. Replace the photography in `public/assets/` — the current photos show the
   shop's own sign, so a new brand needs new photos.
4. Edit `src/data/catalog.js` with the new products.

`brand: null` on a style means the shop's own label and renders as `SHOP.name`.

## Language and direction

Arabic only. `index.html` sets `lang="ar" dir="rtl"` and nothing switches it.
Interface copy is written directly in the components; catalogue copy (names,
colours, blurbs, categories, lookbook captions) lives in `src/data/copy.js`,
keyed by slug, so prices, stock and photography stay in one place.

Layout uses logical properties (`margin-inline-start`, `inset-inline`,
`border-inline-end`), so the interface is RTL from one set of rules rather than
patched. Latin runs that must not mirror - brand names, phone numbers, emails,
sizes - carry the `.ltr` class.

Arabic typography: Cairo, self-hosted and subset to Arabic + Latin at 400, 700
and 900. Letter-spacing and uppercase are disabled under `html[lang="ar"]`,
because tracking breaks Arabic joins and the script has no case.

## Structure

```
src/
  config/shop.js        brand, palette, contact, demo flag
  data/catalog.js       styles, colourways, sizes, stock, prices
  lib/shop.js           money, stock, filtering helpers, image srcset
  context/CartContext.jsx  cart state + localStorage persistence
  components/           Header, Footer, Layout, ProductCard, VideoBlock, Toast
  pages/                Home, Shop, Product, Cart, Checkout, NotFound
  data/copy.js          catalogue copy, keyed by slug
  styles/global.css     the whole design, hand-written, no framework
public/
  assets/               photography, video, fonts, logo, icons
  _redirects            SPA fallback for static hosts
```

Routes: `/`, `/shop`, `/product/:slug`, `/cart`, `/checkout`, and a not-found
page. Shop, Product, Cart, Checkout and NotFound are lazy-loaded, so the landing
page ships only the shell.

## Cart and orders

`CartContext` keeps `[{ style, colour, size, qty }]` in React state and mirrors it
to `localStorage` under a key derived from the shop name, so the bag survives a
reload and stays in sync across tabs. Checkout validates the form, composes the
order as text and hands it to WhatsApp — there is no payment gateway and no
server.

## Images and video

Every product photo has a 400w variant next to it (`*-400.jpg`) and is served with
`srcSet`/`sizes`. Everything below the fold is `loading="lazy"`. The shop video is
attached to the DOM only when the block is within 300px of the viewport, and with
`prefers-reduced-motion` the poster stays and nothing loads or plays.

## Accessibility

Skip link, focus-visible rings, labelled search and form fields, swatches and size
buttons as real `<button>`s with `aria-pressed`, sold-out sizes `disabled` and
announced, `aria-live` on stock and cart quantity, and a native `<dialog>` for the
size guide.

## Deploying

Any static host. `dist/` is plain files.

- **Cloudflare Pages** or **Netlify**: build command `npm run build`, output `dist`.
  `public/_redirects` (`/* /index.html 200`) is already there for deep links.
- **Vercel**: framework preset Vite, same output directory. Add the same rewrite
  if you switch away from `_redirects`.
- **GitHub Pages**: needs a 404.html copy of index.html for deep links.

Without a rewrite rule, a direct visit to `/product/sherpa-zip-hoodie` returns
404 from the host before React runs.

## Demo data

Prices, stock numbers and the size-guide measurements are demo values. They are
labelled on the page while `demoData: true`. Set it to `false` when the shop
fills in real data.
