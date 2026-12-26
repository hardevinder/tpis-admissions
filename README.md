# The Pathseekers International School — Admissions Portal

Admissions website and online enquiry form for **The Pathseekers International School (TPIS)**, one school with two branches at Ramgarh and Vijaypur, Jammu & Kashmir.

- Live portal: https://tpis-admissions.edubridgeerp.in
- Official school website: https://thepathseekers.com/
- Enquiries are stored in **EduBridge ERP** (`POST https://api-pits.edubridgeerp.in/enquiries`).

Built with Next.js 16 (App Router), React 19, TypeScript and Tailwind CSS 4.

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Admissions landing page (hero, branches, about, academics, campus, houses, gallery, process, documents, FAQs, contact) |
| `/enquiry` | Admission enquiry form |
| `/privacy` | Privacy notice for enquiry data |
| `/sitemap.xml`, `/robots.txt`, `/manifest.webmanifest` | SEO / PWA metadata |
| `/opengraph-image`, `/twitter-image` | 1200×630 social sharing image (generated at build) |
| `/api/mock-enquiry`, `/api/mock-enquiry/branches` | **Development-only** stand-in for the ERP API (404 in production) |

## Project structure

```
app/                  routes, layout, metadata files
components/home/      homepage sections
components/admissions/EnquiryForm.tsx
components/layout/    header, footer, mobile action bar
components/analytics/ consent-gated tracking, tracked links
components/ui/        small shared UI pieces
config/school.ts      ★ school facts, admission session, classes, contacts, feature flags
config/content.ts     page copy, gallery, FAQs, documents, process
config/env.ts         environment configuration
lib/enquiry.ts        API contract, validation, submission
lib/analytics.ts      privacy-safe event tracking
lib/structured-data.ts schema.org JSON-LD
public/images/        optimised WebP photos (campus, life, houses, people, brand)
public/videos/        campus tour (720×1280) and school film, both loaded only on play
assets/og/            source images for the generated social image
```

## Changing the admission session

Edit `admissionSession` in `config/school.ts`. The session is **not** derived from the calendar year. Then rebuild.

## Environment

Copy `.env.example` to `.env.local` (development) or set variables on the server. All `NEXT_PUBLIC_*` values are inlined at build time, so rebuild after changing them.

- In **development**, with `NEXT_PUBLIC_ENQUIRY_API_URL` empty, the form posts to the local mock — no test enquiries reach the school's database.
- **Production builds** default to the live EduBridge endpoint, so the existing deployment needs no new variables.

### Testing failure cases with the mock

Use these words in the *student name* (development only):
`failvalidation` → 422, `failserver` → 500, `falsy` → 200 with `success: false`, `slow` → 25 s delay (tests the 20 s timeout).

## Scripts

```bash
npm ci            # install exact locked dependencies
npm run dev       # http://localhost:3000 (uses the mock API)
npm run lint
npx tsc --noEmit  # type check
npm run build
npm start         # production server on 127.0.0.1:4566
```

## Enquiry API contract

The form first loads the branches from `GET {enquiry URL}/branches` (`{ branches: [{ id, name }] }`, the active `InstitutionBranches` in the ERP). A branch is required and its numeric id always comes from the ERP. `/enquiry?branch=ramgarh` or `?branch=vijaypur` (the "Enquire" buttons on the branch cards) preselects the ERP branch whose name contains that place name; if none or several match, the parent chooses. If the ERP has no active branch the question is hidden. **The ERP backend with this endpoint must be deployed before this website**, otherwise the form cannot load branches.

The browser posts JSON with exactly these keys: `branch_id` (numeric ERP id), `student_name, father_name, mother_name, phone, email, address, class_interested, dob, gender, previous_school, remarks`.
`phone` is sent as `+91XXXXXXXXXX`; `class_interested` uses the ERP values `Pre-Nursery, Nursery, LKG, UKG, 1st … 9th`; optional fields are sent as `""`. Success is shown only for a 2xx response that does not contain `success: false`.

## Recommended backend hardening (EduBridge ERP)

The form has a honeypot and minimum-fill-time check, but real protection must be server-side:

- Rate-limit `POST /enquiries` per IP (e.g. 5 per 10 minutes) and return `429`.
- Validate fields server-side (phone pattern, lengths, class whitelist).
- Restrict CORS `Access-Control-Allow-Origin` to `https://tpis-admissions.edubridgeerp.in` (currently `*`).
- Consider Cloudflare Turnstile / reCAPTCHA if spam appears.
- Optionally add `utm_source/medium/campaign` fields so campaign attribution can be stored with the enquiry.
- Avoid logging full request bodies (they contain children's personal data).

## Needs confirmation by school management

See the comments marked `CONFIRM` in `config/school.ts`:

1. Founding year — the History page says 4 April 2017; the official homepage badge says "Since 2008".
2. Classes offered — the official site says Nursery to Grade XII; this portal takes enquiries for Pre-Nursery to Class 9 (as before). Should Classes 10–12 be added (requires ERP class values)?
3. Age criteria — reference date (e.g. 31 March) and Pre-Nursery/LKG ages (not in the official table).
4. Office hours (Mon–Sat, 9 AM–4 PM) — carried over from the previous portal; not on the official site.
5. Vijaypur — PIN code, a photo of the branch, its classes, facilities and CBSE affiliation status. (The official site lists it as an office.)
6. Admission test applicability for early-years classes and admission timeline for 2027–28.
7. Principal's message — the official principal page body is identical to the Chairman's message; a fresh, signed message and a higher-resolution photo are recommended.
8. Transport and boarding — "day-cum-boarding" is mentioned on the official site but no details are published; omitted here.
9. Use of photos — photos are from the school's own website, campus film and marketing folder; confirm consent for images of students.

## Deployment (when approved)

1. `git pull` on the server, then `npm ci && npm run build`.
2. Restart the existing process (`npm start`, port 4566 behind nginx).
3. Check `/`, `/enquiry`, `/sitemap.xml`, `/opengraph-image`.
4. Submit **one** clearly-labelled test enquiry in coordination with the admission office, confirm it in the ERP, then delete it.
5. Submit the sitemap in Google Search Console.
