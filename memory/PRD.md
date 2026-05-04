# Leo Fitness Centre - Landing Page PRD

## Original Problem Statement
Modern, high-converting, SEO-optimized gym landing page for Leo Fitness Centre, Electronic City Phase 1, Bangalore. Phone: +91 9740468813. Dark theme (black + red). Real photos provided. Sticky navbar, floating WhatsApp button with pulse, Google Map embed, lead capture, LocalBusiness schema.

## Architecture
- **Frontend**: React 19 + Tailwind + Sonner toasts + lucide-react icons. Single-page composition with smooth-scroll section IDs.
- **Backend**: FastAPI with one resource `/api/leads` (POST + GET) backed by MongoDB collection `leads`.
- **Fonts**: Bebas Neue (display), Oswald (heading), Manrope (body) via Google Fonts.

## Implemented (2026-05-04)
- SEO: meta title/description, LocalBusiness/HealthClub JSON-LD schema, single H1, image alt text with primary keyword "gym in Electronic City Bangalore"
- Sticky glass navbar w/ mobile menu, smooth scrolling, scroll-aware background
- Hero with full-bleed background image, slow-zoom animation, stats strip, dual CTAs
- About w/ reception image + offset frame, "10+ years" badge, 4 trust points
- Services (Strength, Cardio, Personal Training, Weight Loss) with icon cards + hover lift
- Gallery: bento-style 4-tile grid with grayscale-to-color hover
- Trainers: 3 dummy trainers with photos and Instagram social slot
- Testimonials: 3 reviews with stars
- Final CTA section "Book Your Free Trial Today"
- Contact: lead form (name/phone/email/goal/message) → POST /api/leads, address/phone/timings panel, Get Directions button, Google Maps embed
- Floating WhatsApp button (pulse animation, bottom-right)
- Footer with explore links, contact info, socials

## User Personas
- Local resident in Electronic City Phase 1 looking for an affordable gym
- Tech-park employees searching "gym near me / gym in Electronic City" on Google

## Core Requirements (static)
- Mobile-first responsive
- SEO meta + schema
- All interactive elements have `data-testid`
- WhatsApp prefilled link: https://wa.me/919740468813?text=Hi%20I%20want%20to%20join%20Leo%20Fitness%20Centre

## Backlog (P0/P1/P2)
- P1: Pricing/membership plans section with "Contact for price" CTAs
- P1: Add favicon + manifest with Leo Fitness branding
- P2: Real Google Reviews integration via Places API
- P2: Before/After transformation slider
- P2: Newsletter / weekly tips signup
- P2: Google Analytics + Meta Pixel for conversion tracking
