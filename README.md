# GalleryNine — Art Gallery & Exhibition

Site #146 in MD Tamim Hasan's professional websites pipeline. Original fictional
brand: a Dhaka art gallery in Gulshan-1 showing Bangladeshi painting, sculpture,
photography and print.

## Design
Elegant museum aesthetic — ivory/off-white, charcoal and brass/gold, large serif
display type (Georgia), generous whitespace, masonry artwork grid. Dark
"evening lighting" theme toggle, persisted.

## Pages
- `index.html` — hero, current exhibition, featured artworks, sculpture court,
  artists preview, stats, reviews, visit info + quick booking, newsletter
- `artworks.html` — search, filter by medium/category/price range, sort
  (featured/price/title/year), masonry grid
- `artwork.html?id=` — detail, click-to-zoom lightbox, price/dimensions/medium/
  year, artist link, add to cart, favourite, similar works, enquiry form
- `exhibitions.html` — current/upcoming/past tabs + visit-slot booking form
- `exhibition.html?id=` — detail, ticket booking (date/slot/guests) with
  confirmation and booking number
- `artists.html` / `artist.html?id=` — roster search/filter, bios, works, follow
- `cart.html` + `checkout.html` — quantities, promo code `GALLERY10` (−10%),
  delivery/payment form (card checked in-browser only, only last 4 noted),
  order confirmation with order id; membership checkout via `?plan=`
- `login.html`, `signup.html`, `forgot.html` — localStorage accounts; passwords
  stored only as salted SHA-256 hashes (SubtleCrypto, iterated-hash fallback),
  never plain text, never sent anywhere
- `dashboard.html` — profile edit, orders, tickets (with cancel), favourites,
  followed artists, CSV export of records, sign out
- `about.html`, `contact.html` (validated form), `faq.html` (accordion),
  `membership.html` / `pricing.html` (three tiers → checkout), `404.html`

## Data
28 artworks (oil, acrylic, watercolor, sculpture, photography, mixed media,
print; BDT prices), 12 artists, 6 exhibitions (2026–2027), 6 reviews,
3 membership tiers. Account, cart, favourites, follows, orders, bookings,
enquiries, messages, newsletter, promo and theme persist in `localStorage`
(keys prefixed `gn_`).

## Images
54 Pexels photographs (Pexels License) downloaded into `images/` — no
hotlinking. Every file, subject, photo ID and source URL is recorded in
`images/SOURCES.md`; each was visually checked against its subject.
Portfolio thumbnail: `../portfolio/images/gallerynine.jpg`.

## Run
Static site — open `index.html` or serve the folder with any static server.
GitHub Pages compatible (main branch, root).
