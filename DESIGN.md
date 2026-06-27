---
name: SaleemTourist
description: A premium executive chauffeur and corporate transportation site, built around restraint, heritage, and a navy-and-bronze palette inherited from the SaleemTourist monogram.
---

# Design System: SaleemTourist

## Overview

**Creative North Star: "Modern Heritage Hospitality"** (see [AI_PROMPT.md](AI_PROMPT.md) for the canonical brand spec)

This system borrows its restraint from premium hospitality — a boutique hotel or airline business-class site — where calm whitespace and confident typography do the work that loud color and decoration usually do elsewhere. Navy and Warm Bronze are the inherited brand marks; the rest of the system is built to let them carry weight precisely because they're used sparingly.

The system explicitly rejects the generic Indian taxi-aggregator look: dense banner ads, garish primary-color buttons everywhere, stock photos of generic smiling drivers, and walls of unstyled text. SaleemTourist is a chauffeur and executive transportation partner, not a taxi or ride-hailing service — nothing here should read as a template nobody customized, and the WhatsApp/call CTA must never be buried below decorative content.

**Key Characteristics:**
- Warm ivory base, Navy and Warm Bronze held in reserve for structure and accents
- Confident geometric sans (Poppins) for headline trust signals, clean sans (Inter) for fast-scanning body/UI text and numeric data
- Responsive motion only — slow, restrained feedback and transitions, never choreography
- Every screen converts in one glance: fare, route, and CTA visible without scrolling on mobile

## Colors

**The Restrained Rule.** Navy and bronze together cover no more than ~30% of any given screen's surface (roughly 20% navy, 8% bronze per [AI_PROMPT.md](AI_PROMPT.md)); the base stays warm ivory so the brand mark feels deliberate, not decorative.

### Primary
- **Navy** `#112F4D`: Navigation, footer, hero overlays, headings — structural authority.

### Accent
- **Warm Bronze** `#C7913A`: The default CTA button color ("Request a Booking," "Book on WhatsApp"). Used sparingly elsewhere — icons, highlights, dividers. Never overused.

### Secondary / Background
- **Ivory** `#FAF8F3`: Page backgrounds, large sections.
- **Stone** `#ECE7E2`: Section backgrounds, cards.

### Text
- **Charcoal** `#232629`: Body text.

### Supporting
- **Steel Blue** `#394F69` / **Slate** `#66707A`: Secondary surfaces, muted text, dividers.
- **Silver** `#D9D9D9` / **Border** `#DDD6CC`: Hairlines, borders, disabled states.

## Typography

**Primary Display:** Poppins
**Body Text:** Inter

**Character:** Confident geometric display headlines read as modern and professional on first glance; Inter handles body copy, UI labels, and numeric data (fares, distances, durations) — fast to scan on a phone screen. There is no separate monospace/data tier in this system.

### Hierarchy
- **Display**: Route/page H1s, hero headline, and stat/fare numbers — the trust-establishing moments.
- **Body**: Blurbs, reviews, descriptions — optimized for quick mobile scanning, not long-form reading.
- **Label**: Buttons, nav, badges — sans, likely uppercase/tracked for the CTA-forward UI.

## Elevation

Flat by default, consistent with Responsive motion energy: surfaces sit on the neutral background with a single soft, low-contrast shadow (`0 18px 40px rgba(17,47,77,0.10)`) rather than tiered drop shadows — kept light because the brand personality is "premium through restraint," not glossy. Border radius is crisp and minimal: 3px on buttons/inputs, 4px on cards, 10px on larger panels.

## Do's and Don'ts

### Do:
- **Do** keep the WhatsApp/call CTA visible without scrolling on every page, on mobile.
- **Do** let bronze stay rare and deliberate — restraint is the premium signal, not extra color.
- **Do** use responsive motion only: hover/focus feedback, smooth transitions, no scroll-driven choreography.
- **Do** lead with fare, route, and trust signals (reviews, fixed-fare clarity) before or alongside any contact ask.

### Don't:
- **Don't** build dense banner-ad-style layouts or stack multiple garish primary-color buttons on one screen.
- **Don't** use stock photos of generic smiling drivers.
- **Don't** ship walls of unstyled text — every section should look intentionally designed, never like an uncustomized template.
- **Don't** add scroll-driven or orchestrated animation sequences — this is a Responsive-motion system, not a Choreographed one.
- **Don't** bury the WhatsApp/call CTA below decorative content.
