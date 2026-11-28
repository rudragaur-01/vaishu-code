# Vaishu Enterprises — website

Built with Next.js (JavaScript, App Router). No database, no CMS.

## Run it

```bash
npm install
npm run dev                  # http://localhost:3000
npm run build && npm start   # production
```

## Change the content

**All text, products, prices, contact details and image paths are in one file:**
`content/site.js`

- Lines marked `// SAMPLE` are placeholder values (prices, lead times, email,
  address, stats, testimonials). Confirm them before going live.
- **Hide all prices:** set `settings.showPrices` to `false`.
- **Add a product:** copy one product block in `products`, give it a new `slug`
  and a `category` that matches one of the `categories`. Its page appears at
  `/products/<slug>` automatically. Add `badge: "Bestseller"` to show it on the home page.
- **Images:** put photos in `public/images/` and use the path `/images/name.jpg`.
  - `public/images/gallery/` — product photos, listed with descriptions in the
    `gallery` section at the top of `content/site.js`.
  - `public/images/work/` — real Vaishu projects cropped from Instagram reels.
    Replace them with original high-resolution photos.
  - Logos: `logo.png` (header), `logo-gold.png` (footer, transparent),
    `logo-icon.png` (browser tab).

## Change the look

Brand colours (maroon, gold, cream) and fonts are at the top of `app/globals.css`.

## Enquiry list → future online payments

Visitors add products and quantities to an **enquiry list** (works like a cart,
saved in the browser) and send it on WhatsApp.

- Cart state: `components/EnquiryProvider.js` (`items = [{ slug, qty }]`)
- Cart page: `app/enquiry/page.js` + `components/EnquiryList.js`

To add payments later, keep the same `items` list and replace the
"Send list on WhatsApp" button with a checkout (e.g. Razorpay) that sends the
items to a server route for pricing.

## Files

```
content/site.js     ← all content
app/                ← pages: home, products, products/[slug], services, work, about, contact, enquiry
components/         ← header, footer, product card, enquiry list, icons
app/globals.css     ← all styles
public/images/      ← photos and logo
```
