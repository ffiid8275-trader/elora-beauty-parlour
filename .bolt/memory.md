# Project memory

## Product intent & audience

- Single-page beauty parlour homepage (web app); no extra pages or backend yet.
- Audience: clients of a premium women's beauty salon; goal is elegant, welcoming, feminine, trustworthy.
- Branding "ÉLORA" is a temporary placeholder; business details are placeholders until real info is supplied.

## Brand personality & voice

- Modern pink luxury: premium, calm, refined; avoid dark-luxury aesthetics.
- No fabricated reviews or unsupported business claims; placeholder content is clearly identifiable.

## Visual design & UX direction

- Palette: Pearl White #FFFDFC base, Blush Pink #F8E9ED secondary, Dusty Rose #D9A7B3 accent, Rose Gold #B58B70 premium accent, Deep Plum #392C32 text; predominantly bright/white.
- Glassmorphism used sparingly: translucent frosted navbar (blur, rounded, delicate shadow that deepens on scroll) and a few floating accent cards — not everywhere.
- Sections built: hero (salon photo, serif headline, appointment CTA), six service cards (rose-gold icon tiles, hover lift), about, gallery (slow zoom-on-hover), appointment form (name/phone/service/date/notes with confirmation state), footer with contact/hours.
- Premium typography, strong hierarchy, generous whitespace; soft fade-in-on-scroll and gentle float animations only; no excessive motion.
- Mobile-first, fully responsive across mobile/tablet/desktop.

## Decisions, constraints & rationale

- Stack follows `.bolt/prompt` global instructions (Vite + React, Tailwind, lucide-react icons, `@/` alias, no extra UI/icon packages).
- Booking form is client-side placeholder with confirmation state; real booking integration deferred.
- Build and type check verified passing.

## Open questions & assumptions

- Real business name, contact details, hours, photos, and service list pending.
- Booking backend/CRM integration approach undecided.
- Whether additional pages (services detail, pricing, contact) will be requested later.