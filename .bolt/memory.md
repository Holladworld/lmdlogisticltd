# Project memory

## Product intent & audience

- Single-page marketing site for **LMD International Logistics Limited**, freight forwarding & customs clearing at 4/5 Coconut, Apapa Expressway (Coconut Bus Stop), Apapa, Lagos, Nigeria.
- Primary conversion: contact via **WhatsApp or email** — no backend, no stored data. Quote form has dual send buttons ("Send on WhatsApp" / "Send by Email"); nav, services, CTAs all link out.
- Audience: Nigerian/international shippers needing freight and clearing services.
- Client insists the site convey a **large, legal, luxury, professional firm**.
- Structure originally mirrored creseada.com; client is now explicitly aligning the site closely with Creseada's design (fonts, hero, tabs).

## Brand personality & voice

- Premium, established-firm tone; copy references Apapa as the heart of Nigeria's maritime trade, discretion, uncompromising standards.
- Clear, action-oriented CTAs ("Chat With Us on WhatsApp", "Send by Email", "Request a Quote →").

## Visual design & UX direction

- **Fonts (matched to Creseada):** Manrope headings, DM Sans body — replaces earlier Sora/Inter choice.
- **Colors:** deep navy blue hero background (a **gradient with subtle corner glow + faint grid pattern**, not an image). Green remains the single lead color; **yellow reintroduced as accent only** to avoid overpowering: eyebrow/eyebrow headline text, trust-badge dots, thin yellow strip on logo mark, pulsing map pin, button hover states. White body backgrounds, generous whitespace; dark sections (Our Network, branch locator map).
- **Hero:** rebuilt to mirror Creseada — yellow eyebrow ("Supporting African Commerce Worldwide"), main heading "Freight forwarding that moves business forward.", integrated-services paragraph, buttons "Request a Quote →" and "Explore our solutions". Floating WhatsApp + email card from earlier still applies.
- **Service Details tabs section (new):** clickable tabs (Air Freight, Sea Freight, Customs Clearing, Haulage, Warehousing, Project & Heavy-Lift, International Moving); each tab = photo, title, description, four capability bullets, "Request a [service] quote →" button opening WhatsApp pre-filled with that service.
- **Interactive branch locator (new):** dark Nigeria map panel with glowing pins; clicking pin or branch button updates a detail card (address, focus area, hours, per-branch WhatsApp button). Branches: Apapa (HQ), Apapa Port Operations, Port Harcourt, Abuja, Kano.
- **Partners marquee (new):** scrolling strip of partner/accreditation cards — Hapag-Lloyd, Maersk, MSC, Grimaldi, CMA CGM, NPA, FIATA, Lagos Port Complex — as text-and-icon cards (no official logo images). Client wants real logos: sea shipping lines serving Lagos ports + FIAM-accredited international movers; awaiting logo files.
- Real logistics photography; fully responsive mobile → desktop; smooth scroll; Lucide icons per `.bolt/prompt`.

## Decisions, constraints & rationale

- Vite + React, Tailwind, lucide-react, `@/` alias (global instructions live in `.bolt/prompt`).
- No backend/env vars/database — zero-config deploy; all contact via WhatsApp/email links.
- Single lead color (green) with restrained yellow accents resolves earlier green/yellow conflict; deep blue is a section background, not a brand swap.
- `src/config` centralizes brand colors, contact details, WhatsApp number, email. Contacts wired in: WhatsApp **+234 706 104 9014**; email **lmdinternationallogistics@gmail.com**; address **4/5 Coconut, Apapa Expressway, Coconut Bus Stop, Apapa, Lagos, Nigeria**.
- Blank-page issue previously diagnosed as stale preview (refresh fixes); font loading moved early to avoid blank first paint.
- Recommended: branded email (info@lmdinternationallogistics.com) once domain is live; Gmail fine for now.
- Client asked to reuse Creseada's headline copy; implemented as adapted version ("Supporting African Commerce Worldwide") — verbatim copying of competitor copy should be avoided long-term.

## Open questions & assumptions

- **Branch list unconfirmed:** Kano was added as a fifth branch by inference; client must confirm which branches are real (previously modeled on Creseada's Lagos/Port Harcourt/Abuja).
- Partner logo files not yet provided — marquee uses placeholder text/icon cards; swap when received.
- Logo asset quality/availability still unconfirmed; current logo is code-rendered green mark with yellow strip.
- Branded domain/email pending; Gmail is interim.
- Assumed single-page layout remains sufficient; no separate pages requested.