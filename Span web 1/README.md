# Span Healthcare — Next.js Website

Smart Healthcare Funding for Nigerians. Built with Next.js 14, TypeScript, and Tailwind CSS.

---

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS (custom Span brand config)
- **Fonts:** League Spartan + Poppins (Google Fonts)
- **Icons:** Lucide React + custom SVGs
- **Deployment:** Vercel

---

## Brand Colors

| Token | Hex | Usage |
|---|---|---|
| `span-teal` | `#3d9cb0` | Primary — buttons, links, icons |
| `span-teal2` | `#5ab3c6` | Hover states, gradients |
| `span-muted` | `#98b7b9` | Secondary accents, footer |
| `span-navy` | `#1a2e38` | Text, headings |
| `span-light` | `#f4f9fb` | Section backgrounds |
| `span-lighter` | `#e8f4f7` | Alternate sections |

---

## Pages

| Route | File | Description |
|---|---|---|
| `/` | `src/app/page.tsx` | Home — full landing page |
| `/how-it-works` | `src/app/how-it-works/page.tsx` | 4-step process |
| `/services` | `src/app/services/page.tsx` | All 6 services |
| `/why-span` | `src/app/why-span/page.tsx` | Health savings case + disease data |
| `/stories` | `src/app/stories/page.tsx` | Member testimonials |
| `/partners` | `src/app/partners/page.tsx` | Partner profiles + marquee |
| `/contact` | `src/app/contact/page.tsx` | Contact form + FAQ |

---

## Shared Data

All content lives in **`src/lib/constants.ts`** — edit this file to update:
- Navigation links
- Brand info (phone, email, address)
- Services
- Health stats
- Testimonials
- Partners
- How it works steps

---

## Local Development

```bash
# 1. Install dependencies
npm install

# 2. Run dev server
npm run dev

# 3. Open browser
http://localhost:3000
```

---

## Deploy to Vercel (5 minutes)

### Option A — Via GitHub (recommended)

```bash
# 1. Push to GitHub
git init
git add .
git commit -m "Initial commit — Span Healthcare"
git remote add origin https://github.com/YOUR_USERNAME/span-healthcare.git
git push -u origin main

# 2. Go to vercel.com
# 3. Click "Add New Project"
# 4. Import your GitHub repo
# 5. Click Deploy — done
```

### Option B — Vercel CLI

```bash
npm install -g vercel
vercel --prod
```

---

## Environment Variables

Currently none required. When adding Supabase or Paystack:

Create `.env.local`:
```
NEXT_PUBLIC_SUPABASE_URL=your_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_key
NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY=your_key
```

Add these same variables in **Vercel Dashboard → Project → Settings → Environment Variables**.

---

## Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout (Navbar + Footer)
│   ├── page.tsx            # Home page
│   ├── not-found.tsx       # 404 page
│   ├── how-it-works/
│   ├── services/
│   ├── why-span/
│   ├── stories/
│   ├── partners/
│   └── contact/
├── components/
│   └── layout/
│       ├── Navbar.tsx      # Sticky nav + mobile drawer
│       └── Footer.tsx      # Dark footer
├── lib/
│   ├── constants.ts        # All site content
│   └── utils.ts            # cn() helper
└── styles/
    └── globals.css         # Brand tokens + Tailwind layers
```

---

© 2025 Span Healthcare · Kaduna, Nigeria
