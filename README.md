# Luxury Makeup Artist Portfolio

Premium, mobile-first portfolio website for a bridal and event makeup artist.

## Stack
- Next.js 15
- TypeScript
- Tailwind CSS
- Framer Motion
- next-themes (dark/light)

## Setup
1. Install dependencies:
   npm install
2. Start dev server:
   npm run dev
3. Build production:
   npm run build
4. Run production:
   npm run start

## SEO Included
- Metadata + Open Graph in app layout
- Schema.org JSON-LD (BeautySalon)
- sitemap.xml via app route
- robots.txt via app route
- web app manifest

## Booking Flow
- Booking form posts to /api/book
- API validates request and returns WhatsApp deep-link + email summary payload
- Frontend opens WhatsApp with pre-filled inquiry data

## Notes
- Replace placeholder phone, email, location, social handles, and images with real brand assets.
- To send actual email notifications, integrate Resend/SendGrid inside src/app/api/book/route.ts.
- Live Instagram posts are supported via `src/app/api/instagram/route.ts`.

## Instagram Live Sync Setup
1. Create an Instagram Basic Display access token.
2. Add to `.env.local`:
   `INSTAGRAM_ACCESS_TOKEN=your_token_here`
3. Restart dev server.

When token is present, the homepage Instagram section fetches live media.
Without token, it shows curated fallback images and links to profile/reels.
