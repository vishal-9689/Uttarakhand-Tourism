# DevBhoomi Travels — Uttarakhand Tourism & Char Dham Yatra

A premium, animated, fully responsive frontend for an Uttarakhand tourism platform.
Built with **Next.js 14 (App Router) + React + TypeScript + Tailwind CSS + Framer Motion**.
No backend — every page uses static/dummy data from `src/lib/data.ts`.

## Getting started

This project's dependencies could not be installed in the sandbox that generated it
(no registry access), so it hasn't been build-tested end-to-end. Every file was
syntax-checked individually with `tsc`, but please run a local build before deploying.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

```bash
npm run build   # production build
npm run start   # serve the production build
```

## Design system

- **Palette:** Sky blue, Emerald green, Saffron and warm white/near-black (`tailwind.config.ts`
  → `sky`, `emerald`, `saffron`, `ink` scales), matching the brief's spiritual + nature theme.
- **Type:** Outfit for headings (`font-heading`), Poppins for body copy (`font-body`),
  loaded via `next/font/google` in `src/app/layout.tsx`.
- **Signature motif:** A saffron-to-emerald-to-sky "yatra route" gradient (`.text-gradient-yatra`)
  and a glowing diya/route-timeline device used on the Char Dham page, tying the spiritual
  pilgrimage theme to the page's structure.
- **Glassmorphism:** `.glass` / `.glass-card` utility classes in `globals.css` — soft blur,
  translucent backgrounds, and elevated shadows (`shadow-glass`, `shadow-glass-lg`).
- **Dark mode:** class-based via `next-themes`, toggle in the navbar.

## Pages

| Route | Description |
|---|---|
| `/` | Home — hero, search widget, featured packages, destinations, cab preview, AI planner preview, why-us, testimonials, gallery, FAQ, contact |
| `/destinations` | All 15 destinations with category filtering |
| `/packages` | Tour packages with a budget/duration/type filter sidebar |
| `/chardham` | Dedicated Char Dham landing page with route timeline |
| `/cab-booking` | Vehicle selection + booking form |
| `/ai-planner` | Split-layout AI itinerary generator (UI only, sample data) |
| `/about` | Story, mission, vision, timeline, stats, team, certifications |
| `/gallery` | Masonry-style gallery with lightbox |
| `/testimonials` | Full testimonials list |
| `/contact` | Contact form, office info, map placeholder, WhatsApp |

## Backend setup (MongoDB + Mongoose + NextAuth)

The backend lives inside this same Next.js app as API routes — no separate server needed.

### 1. Create a MongoDB database
Easiest path: [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) free tier.
- Create a cluster → create a database user → allow your IP (or `0.0.0.0/0` for dev)
  → copy the connection string.

### 2. Configure environment variables
Copy the template and fill in real values:
```bash
cp .env.local.example .env.local
```
```env
MONGODB_URI="mongodb+srv://<user>:<password>@<cluster>.mongodb.net/devbhoomi?retryWrites=true&w=majority"
NEXTAUTH_SECRET="paste output of: openssl rand -base64 32"
NEXTAUTH_URL="http://localhost:3000"
```

### 3. Install & run
```bash
npm install
npm run dev
```
MongoDB collections (`users`, `bookings`, `contactmessages`) are created automatically
the first time each Mongoose model is used — no manual migration needed.

### 4. What's wired up
| Feature | Route(s) |
|---|---|
| Register | `POST /api/auth/register`, page at `/register` |
| Login / session | NextAuth credentials provider at `/api/auth/[...nextauth]`, page at `/login` |
| Create booking (package or cab) | `POST /api/bookings` — **requires sign-in** |
| List my bookings | `GET /api/bookings` |
| Cancel a booking | `PATCH /api/bookings/:id` `{ status: "cancelled" }` |
| Contact form | `POST /api/contact` — no sign-in required |
| Dashboard (my bookings UI) | `/dashboard` — protected by `src/middleware.ts` |

Try it end to end: **Register** → open **Packages** → click **Book Now** on any card
(or go to **Cab Booking**) → fill the form → check **My Bookings** in the account menu.

### 5. Passwords & security
Passwords are hashed with `bcryptjs` before being stored — never stored in plain text.
`NEXTAUTH_SECRET` signs the session JWTs; keep it out of version control (already in `.gitignore`).

### 6. Extending it
- **Admin panel**: the `User` model already has a `role: "customer" | "admin"` field —
  add an `/admin` route gated on `session.user.role === "admin"` to manage bookings/content.
- **Real AI itinerary generation**: the AI Planner page (`/ai-planner`) still uses static
  sample data. Wire it to `POST /api/ai-planner` calling the Anthropic or OpenAI API with
  the form inputs, and stream/return a generated itinerary in the same `ItineraryDay[]` shape.
- **Payments**: add a Razorpay/Stripe order-creation route and update a booking's `status`
  to `"confirmed"` on successful payment webhook.
- **Emails**: send a confirmation email on booking creation via Resend/Nodemailer inside
  `src/app/api/bookings/route.ts`.



- Images use `picsum.photos` seeded placeholders (deterministic, no API key). Swap the `img()`
  helper in `src/lib/data.ts` for real Uttarakhand photography before shipping.
- All forms (`onSubmit={(e) => e.preventDefault()}`) are UI-only — wire them to your backend
  or a form service (e.g. an API route, Formspree) when ready.
- `react-hook-form` is included in `package.json` per the brief's tech stack but the current
  forms use plain controlled/uncontrolled inputs for simplicity — swap in RHF if you want
  client-side validation.
- Shadcn UI was requested in the tech stack; no components are pre-installed since that
  requires its CLI and network access. Run `npx shadcn@latest init` locally to add it.
