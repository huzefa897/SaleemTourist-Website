<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

---

# AI_PROMPT.md

# SaleemTourist — Brand & Design System

> This document is the single source of truth for every AI working on the SaleemTourist website.
>
> Every page, component, illustration, interaction, and piece of copy must follow these guidelines.
>
> Before implementing any visual work, also check `/website-design.png` in the project root — it is the authoritative visual design system reference (brand mark, color palette, typography scale, UI elements, icon set, spacing, and shadow/radius tokens). Where this document and the image differ, the image's "01. BRAND" design-system panel wins; this document should be kept in sync with it.

---

# Project Overview

SaleemTourist is an established chauffeur-driven transportation company based in Hyderabad, India.

The company has served corporate clients, executives, hotels, families, tourists, and organizations for over 20 years.

SaleemTourist does **not** position itself as a taxi company or ride-hailing service.

Instead, it should be perceived as a premium chauffeur and executive transportation partner.

---

# Brand Positioning

SaleemTourist sells **confidence**, **professionalism**, and **peace of mind**, not transportation.

Customers should feel that every journey is carefully planned, punctual, comfortable, and professionally managed.

The experience should resemble a luxury hospitality brand more than a taxi booking platform.

Think:

- Taj Hotels
- Oberoi Hotels
- Aman Resorts
- Mercedes-Benz Corporate Mobility

Do **not** take inspiration from:

- Uber
- Ola
- Generic taxi booking websites
- Car rental companies
- Flashy luxury vehicle websites

---

# Brand Personality

The brand should feel:

- Established
- Professional
- Warm
- Reliable
- Quietly luxurious
- Hospitable
- Refined
- Executive
- Trustworthy

Avoid:

- Loud marketing
- Aggressive CTAs
- Bright colours
- Cheap promotions
- Discount-focused messaging
- Technology startup aesthetics

---

# Design Philosophy

The design language should be:

Modern Heritage Hospitality

Luxury should come from restraint.

Not decoration.

Not excessive animations.

Not gradients.

Not visual clutter.

Every page should feel timeless.

---

# Brand Pillars

## Heritage

Founded 2004. 20+ years of trusted service.

Experience should be visible throughout the website.

Tagline (per `website-design.png` logo lockup): "Executive Travel. Exceptional Every Time."

---

## Hospitality

Drivers represent the company.

The experience begins before entering the vehicle.

---

## Professionalism

Punctual.

Prepared.

Consistent.

Reliable.

---

## Comfort

Stress-free travel.

Quiet journeys.

Clean vehicles.

Courteous chauffeurs.

---

## Reliability

The greatest luxury is dependability.

---

# Colour System

_(exact values from the `website-design.png` reference markup, "01. Brand → Colour Palette")_

Primary

Navy

#112F4D

Used for:

- Navigation
- Footer
- Hero overlays
- Headings
- Primary buttons

---

Secondary

Steel Blue

#394F69

Used for secondary surfaces and supporting UI accents alongside Navy.

---

Tertiary

Slate

#66707A

Used for muted UI elements, secondary text, and subtle dividers.

---

Accent

Warm Bronze

#C7913A

Used sparingly.

Highlights.

Icons.

The signature CTA button colour (e.g. "Request a Booking", "Corporate Enquiry") in the reference page mockups.

Never overuse bronze.

---

Background

Ivory

#FAF8F3

Page backgrounds. Large sections.

---

Supporting

Stone

#ECE7E2

Section backgrounds. Cards.

Silver

#D9D9D9

Borders, disabled states, hairlines.

Hairline border tint used throughout the reference UI: `#DDD6CC`

---

Text

Charcoal

#232629

---

System

Success

#2E7D32

Confirmation states only (e.g. booking submitted).

White

#FFFFFF

---

# Colour Ratios

Approximately

70%

Ivory

20%

Navy

8%

Stone / Steel Blue

2%

Warm Bronze

Bronze should always feel premium and used as an accent, not a primary surface.

---

# Typography

_(per `website-design.png`, "02. TYPOGRAPHY")_

Headings

Poppins

Body Text

Inter

### Type Scale (Desktop)

| Style    | Font             | Size / Line-height |
| -------- | ---------------- | ------------------ |
| H1       | Poppins SemiBold | 48 / 56            |
| H2       | Poppins SemiBold | 32 / 40            |
| H3       | Poppins Medium   | 24 / 32            |
| H4       | Poppins Medium   | 20 / 28            |
| H5       | Poppins Medium   | 16 / 24            |
| Body 1   | Inter Regular    | 16 / 24            |
| Body 2   | Inter Regular    | 14 / 20            |
| Caption  | Inter Regular    | 12 / 16            |
| Overline | Inter Medium     | 12 / 16            |

Navigation

Inter SemiBold

Buttons

Inter Medium

Avoid decorative fonts.

---

# Layout

Use generous whitespace.

Avoid dense interfaces.

Content should breathe.

Desktop Container

1180px

Reading Width

700px

12-column responsive grid.

Spacing follows the scale in the [Spacing](#spacing) section above (4, 8, 12, 16, 24, 32, 48, 64, 96px).

---

# Spacing

_(exact values from the `website-design.png` reference markup, "05. Spacing / Radius")_

Scale: 4px, 8px, 12px, 16px, 24px, 32px, 48px, 64px, 96px

---

# Border Radius

Buttons and inputs: 3px (near-square, not pill-shaped)

Cards and vehicle/photo tiles: 4px

Panels and page containers: 10px

Keep corners crisp and minimal — this system does not use large rounded corners.

---

# Shadows

_(exact value from the `website-design.png` reference markup)_

`0 18px 40px rgba(17,47,77,0.10)`

A single soft, low-contrast shadow used for panels and page containers. Avoid floating dashboard shadows or multiple shadow tiers.

---

# Buttons

_(exact classes from the `website-design.png` reference markup)_

Primary

Navy background, white text

Used for general primary actions inside page content.

Hover

Slightly darker navy

---

Secondary

Transparent background, navy border, navy text

Hover

Navy fill, white text

---

Bronze (CTA)

Bronze background, white text

This is the button actually used for the highest-emphasis calls to action throughout the reference mockups — "Request a Booking," "Corporate Enquiry," "Send Message," "Submit Request," "Go to Homepage." Treat Bronze as the default for primary conversion CTAs; reserve plain Navy primary buttons for secondary in-page actions.

---

Ghost / Link

Text only, navy colour

Small arrow animation ("Learn More →")

---

# Cards

Large padding.

Thin borders.

Editorial spacing.

Minimal decoration.

No glassmorphism.

No gradients.

---

# Motion

Luxury moves slowly.

Fade

250–800ms

Small lift

Scale

1.02

No bounce animations.

No exaggerated transitions.

---

# Photography

Photography should focus on experiences.

Preferred:

- Chauffeurs greeting guests
- Airport pickup
- Executives entering hotels
- Business travel
- Families loading luggage
- Chauffeur opening doors
- Hotel arrivals
- Clean interiors
- Professional interactions

Avoid:

Cars parked on empty roads.

Drivers standing beside vehicles.

Overly posed stock photography.

Luxury sports cars.

Photography should communicate hospitality.

---

# Iconography

_(per `website-design.png`, "04. ICONS")_

Simple outline icons.

2px stroke.

Rounded ends.

Consistent style.

Core icon set (per the `website-design.png` reference): Airport, Corporate, Hotel, Event, City Transfer, Outstation, Safety.

---

# Components

Navigation

Minimal.

Clean.

White background.

Large spacing.

---

Hero

Large photography.

Minimal copy.

Elegant typography.

Dark overlay.

---

Service Cards

Image first.

Text second.

Simple layout.

---

Testimonials

Editorial style.

No speech bubbles.

---

Fleet

Large photography.

Minimal specifications.

---

Contact Section

Elegant.

Personal.

Not just a generic form.

---

# Homepage Goals

The homepage should communicate:

1. Trust

2. Heritage

3. Professionalism

4. Chauffeur Experience

5. Corporate Expertise

6. Easy Booking

The homepage should not immediately focus on vehicles.

It should focus on service.

---

# Tone of Voice

Write like a luxury hospitality brand.

Not like an advertisement.

Prefer

"Executive chauffeur services delivered with professionalism and over two decades of trusted experience."

Instead of

"Best taxi service in Hyderabad."

Avoid exaggeration.

Avoid buzzwords.

Avoid excessive exclamation marks.

---

# Logo

Preserve the existing logo structure.

Do not redesign it.

If necessary, modernise only the colour palette while preserving recognisability.

The logo should evolve rather than be replaced.

---

# Signature Design Motif

The oval emblem in the logo should become a recurring visual element.

Possible uses:

- Section dividers
- Image masks
- Background watermark
- Decorative borders
- Embossed texture
- Icon framing

This creates a unique identity across the website.

---

# User Experience Goals

Users should immediately feel:

"This company is experienced."

"I can trust them."

"They take care of everything."

"This feels more like a hospitality company than a taxi service."

---

# Things to Avoid

Do NOT create:

- Ride-hailing interfaces
- Dashboard-like pages
- Bright gradients
- Glassmorphism
- Neon colours
- Oversized icons
- Overly rounded playful UI
- Stock taxi website layouts
- Generic Bootstrap appearance

Avoid making the website feel like an app.

It should feel like a premium company website.

---

# Success Criteria

Every design decision should satisfy these questions:

- Does this increase trust?
- Does this feel timeless?
- Does this communicate professionalism?
- Would a corporate executive feel confident booking?
- Does this resemble premium hospitality more than transportation?

If the answer is "no", redesign it.

---

# Core Principle

SaleemTourist is not selling vehicles.

SaleemTourist is selling confidence, professionalism, hospitality, and peace of mind.
