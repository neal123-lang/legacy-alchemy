# The House of Legacy Alchemy™ — Next.js build

A Next.js App Router + Tailwind CSS v4 implementation using the supplied final client copy and approved image assets. WordPress and Elementor are not used.

## Run locally

- Node.js 20.9+ recommended
- `npm install`
- `npm run dev`
- Open `http://localhost:3000`
- Production: `npm run build && npm start`

## Stack
- Next.js 15 / React 19 / TypeScript
- Tailwind CSS v4
- GSAP + ScrollTrigger for staged reveals and scroll progress
- Lenis for smooth scrolling
- next/image for responsive local image delivery

## Experience architecture
- Home is one continuous experience: Threshold → Fire → Well → The House Opens.
- The House Opens has exactly three principal doors: The Pilgrimage, The Book of Remembrance, The Hearth.
- The Pilgrimage continues into Legacy Alchemy → Life from Home → Is This Your Season? → Come... Walk With Me.
- The choice point presents three distinct doorways; no package comparison or ranking.
- Begin Here is intentionally omitted from public header/footer navigation.
- House Gatherings has no public purchase, booking or application route.
- Life from Home and Is This Your Season? intentionally have no hero photograph.
- Book of Remembrance and Keeper use their approved supplied imagery.

## Motion direction
Editorial, cinematic motion: smooth scroll, slow image reveals, staggered copy entrances, scroll progress, restrained hover transitions. It avoids flashy animation, respects `prefers-reduced-motion`, and uses transform/opacity/clip-path effects for compositing-friendly motion. The supplied implementation notes explicitly request subtle movement and caution against excessive animation.

## Copy and visual identity
Website copy is extracted from the supplied final-for-implementation documents. The `lib/copy.json` file preserves line order. The duplicate House Opens doorway pair is rendered once, as instructed by the mock-up feedback. Palette: `#F6F4F1`, `#2E2E2E`, `#C6B48A`. Authentic approved imagery is used, with image-specific crops rather than generic stock.

## Production connections still required
- Configure Tina's real contact email and secure form delivery for Begin Here.
- Connect payment provider and calendar for Sovereign Seat. The supplied copy states 75–90 minutes and $444; no payment provider/calendar credentials were supplied.
- Keep House Gatherings behind existing-pilgrim access; no public booking or payment flow is included.
- Add client-approved privacy and terms copy.
- Add approved vector/master sigil when provided; no sigil is invented here.
- Set real production domain in metadata and add analytics/SEO schema once domain and legal details are confirmed.

## Reference
The supplied reference URL returned HTTP 503 during this build, so the exact live page could not be inspected. The implementation takes the described high-end immersive direction—cinematic scroll storytelling, staged reveals and rich image movement—without copying another site's proprietary layout or identity. The client's own documents remain authoritative for the House's architecture, copy, imagery and restraint.
