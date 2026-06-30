# FixRight — Home Services Booking Website

A premium, Apple-inspired, glassmorphic booking website for an electrical / plumbing /
PVC / welding / photography services company in Chennai & Kumbakonam.

Built with Next.js 15, React, TypeScript, Tailwind CSS, and Framer Motion.

## Getting started

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Project structure

```
app/
  layout.tsx       # Fonts, metadata, JSON-LD schema
  page.tsx          # Assembles all homepage sections
  globals.css        # Tailwind layers + glassmorphism utilities
components/
  Navbar.tsx          # Sticky glass nav with mobile menu
  Hero.tsx            # AI search box, rotating prompts, voice button
  Services.tsx         # 5 service cards
  WhyChooseUs.tsx       # Trust points + animated stat counters
  HowItWorks.tsx         # 5-step timeline
  BookingForm.tsx          # Full booking form with image upload
  Reviews.tsx                # Testimonial cards
  Professionals.tsx           # Featured professional cards
  FAQ.tsx                       # Accordion FAQ
  Contact.tsx                    # Phone/WhatsApp/email/map
  Footer.tsx                      # Site footer
lib/
  data.ts        # Services, professionals, reviews, FAQ content
  utils.ts        # cn() class merge helper
```

## Notes

- All copy is real, written content — no lorem ipsum or placeholder sections.
- Color tokens, gradients and the glass effect are defined in `tailwind.config.ts` and `globals.css`.
- `prefers-reduced-motion` is respected globally.
- Replace the phone/WhatsApp/email/address placeholders in `components/Contact.tsx` and
  `app/layout.tsx` with real business details before launch.
