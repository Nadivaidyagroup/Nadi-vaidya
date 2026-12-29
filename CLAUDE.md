# nadivaidya.in — Nadi Vaidya Clinics website (Karnal & Vrindavan)

Handoff notes for Claude. Owner talks in Hindi/Hinglish; reply in simple Hindi.

## How the site works
- React (Vite) frontend in `src/`, PHP + MySQL API in `api/` (cPanel hosting on GoDaddy, managed by the developer).
- **Auto-deploy:** every push to `main` runs `.github/workflows/deploy.yml` → builds → FTPS upload to hosting (~2–3 min). Secrets `FTP_SERVER`, `FTP_USERNAME`, `FTP_PASSWORD`, `DB_PASSWORD` are set in GitHub. Never put passwords in code.
- DB password is read from `api/config/db.secret.php` (created by the deploy, not in git).
- `.npmrc` has `legacy-peer-deps=true` (bootstrap 4 vs jquery 4) — keep it.
- Old Gurukul/Pharmacy URLs are 301-redirected in `public/.htaccess`.

## Where things live
- **All clinic facts** (address, phone, OPD time/dates, doctors, celebrity line): `src/data/clinics.js`
- Therapies (13, with photos): `src/data/therapies.js`, `src/components/Therapies.jsx`, images in `src/assets/images/therapies/`
- **New design (owner's ZIP, 29 Dec 2026)** in `src/nv/`: `/` = `nv/pages/NvHome.jsx`, `/karnal-clinic` + `/vrindavan-clinic` = `nv/pages/NvClinic.jsx`, `/appointment` = `nv/pages/NvAppointment.jsx`. Shared header/footer/vaidya cards/calendar: `nv/parts.jsx`; styles `nv/nv.css` (all classes `nv-…`); Hindi/English toggle `nv/lang.js` (localStorage `nv-lang`, also `nv-place`, `nv-date`); IST helpers `nv/time.js`; images `public/nv/`. Fonts Rozha One + Mukta (index.html). Clinic names/addresses/dates for these pages: `NV_CLINICS` / `NV_DOCTORS` in `src/data/clinics.js`. Other pages keep their content with the new header (`TopBar`) and footer via `src/components/Layout.jsx`. Old `pages/Home.jsx`, `ClinicPage.jsx`, `BookAppointment.jsx`, `components/Header.jsx`/`Footer.jsx` are no longer routed (AboutUs still imports `ClinicCard`).
- About Us: `src/pages/AboutUs.jsx` (+ team `src/components/OurTeam.jsx`, org cards `src/components/OurOrgs.jsx`)
- Health Blog (स्वास्थ्य लेख): public `/blog` (`src/pages/Blog.jsx`) + `/blog/:slug` (`src/pages/BlogPost.jsx`), latest 3 on Home (`src/components/BlogCards.jsx`). Disease categories: `src/data/blogCategories.js`. API `api/clinic-blogs/*` (table `clinic_blogs`, auto-created; old unrelated `blogs` table — don't touch). Cover photos → `/uploads/blogs/` (deploy never touches `uploads/`). Admin: `/admin/blogs`, `/admin/add-blog` (`src/admin/pages/BlogEditor.jsx`). To publish an article from code (no admin login needed): add `api/clinic-blogs/seed/<name>.json` (+ cover in `public/blog-covers/`) — inserted once on the next API call; admin edits/deletes are never overwritten.
- **Every article in 12 languages** (owner's rule): hi (original) + en, pa, gu, mr, bn, ta, te, kn, ml, or, as. Translations: table `clinic_blog_translations`; seed files `seed/<name>-<lang>.json` with `{slug, lang, title, excerpt, content}`; URLs `/blog/<slug>/<lang>`; page UI strings in `src/data/blogLanguages.js`; admin edits each language in its tab. Keep the Sanskrit shloka in Devanagari and keep medical safety lines in every language.
- **Daily article at 9:00 AM IST** (owner's rule): a scheduled task runs every evening and follows `docs/blog/DAILY_ARTICLE.md` — next topic from `docs/blog/topics.json`, Hindi + 11 translations as seed files with `publish_at`, cover via `scripts/blog-cover.cjs`, check with `scripts/check-blog-seed.py`, push to `main`. Public pages only show a post once `created_at <= NOW()` (future `created_at` = scheduled); admin can also set "कब प्रकाशित हो".
- **Blog quiz (owner, 20 Dec 2026):** `src/components/BlogQuiz.jsx` (under each article in `BlogPost.jsx`) loads the widget `https://nadi-vaidya-api.onrender.com/web-quiz.js` from the Smart Health API. Login = app account (mobile + PIN); ₹2 per right answer, one quiz a day; these rupees work only for the online consultation. Questions live in repo `nadi-vaidya-smart-health-app` at `apps/api/seed/web-quiz/clinic/<slug>.json` (answers stay on the server); the daily task adds them (step 8b of `docs/blog/DAILY_ARTICLE.md`). No questions → the quiz hides itself.
- **Visitor count (own, no Google needed):** `src/components/SiteStats.jsx` sends each page view to `api/stats/hit.php` (tables `site_pageviews_daily`, `site_sources_daily`, `site_visitors_daily`; no IP/name stored; bots and /admin skipped). Report: `/admin/stats` (`src/admin/pages/Stats.jsx`). Optional GA4 / Microsoft Clarity IDs go in `src/config/analytics.js`. Google Search data: Windsor.ai `searchconsole` connector, account `sc-domain:nadivaidya.in`.
- Spam URLs like `/ytrmm/s1983707.html` (old hack) return 410 via `public/.htaccess`; ask the developer to delete such folders on the server.
- Home page videos: `src/data/videos.js`, shown by `src/components/VideoSection.jsx`. Self-hosted in `public/videos/` (re-encode to H.264 MP4 with ffmpeg, ~10–20 MB, + a poster JPG). **Never show a Google Drive link/embed (owner's rule).** YouTube `youtubeId` also supported.
- Online booking: `src/nv/pages/NvAppointment.jsx` (only free slots from `slots.php` are shown; saves via `book.php`) + `api/appointments/*` (table `clinic_appointments`, auto-created; an older unrelated `appointments` table exists — don't touch). Admin list: `/admin/appointments`.

## Business rules (from the owner)
- OPD 8:00 AM–1:00 PM, both clinics. Karnal 1st–10th, Vrindavan 11th–month end (incl. 31st). All three doctors at both clinics. All therapies at both clinics.
- Booking: 15-min slots, 1 patient per slot, no closed days; WhatsApp + call also offered.
- Karnal: AyurVaidya Wellness, 4 R.K. Puram, Gali No. 10, Kunjpura Road, Karnal 132001 — 99922 42267 (map pin https://maps.app.goo.gl/z2YwcKdLS9Q5JnwS9).
- Vrindavan: Vrindavan Swasthya Seva Kendra, Shop No. 5, Radha Rani Palace, near Shri Radha Teela, Parikrama Marg, Vrindavan, Mathura 281121 — 99922 42267 (same number as Karnal for call + WhatsApp, owner's rule) (map pin https://maps.app.goo.gl/CTKHXGrxZEyFbHdG9).
- Doctors: Dr. Ajit Singh Yadav (BAMS), Dr. Saloni Yadav Vashist (BAMS, MD (DN)), Dr. Mohit Vashist (BAMS, MD (AM)). English spelling "Vashist"; Hindi "वशिष्ठ".
- Line under doctors/hero: "बॉलीवुड, शीर्ष व्यापारिक घरानों एवं राजपरिवारों के परामर्शदाता".

## Style rules
- **Old content pages look like the new home (owner, 29 Dec 2026):** palette deep green #0b3b31 / #0a332b, amber #f7b563, accent #8a4b0c, cream #f1f0e2, ivory #fbfaf3, line #c3cfba; Rozha One headings, Mukta text, 9px buttons. Overrides in `src/nv/legacy.css` (scoped to `<main class="nv-legacy">` in Layout); old colours were replaced in the page CSS files.
- **Icons (owner, 20 Dec 2026): same as the Smart Health app, everywhere.** Use `<NvIcon n="…" size={…} />` (`src/components/NvIcon.jsx`, Tabler line icon in an ivory disc with amber ring, deep-green icon — recoloured 29 Dec 2026 to match the new design). Never emoji as an icon, never a leaf icon. Icon cards: white, thin sage border, deep-green title (`src/components/nvIcon.css`).
- **3D buttons (owner, 29 Dec 2026):** main calls-to-action use `className="nv-btn3d nv-btn3d--amber|ivory|green|outline"` inside an `.nv-root` (styles in `src/nv/nv.css`; `.nv-btnrow` = equal-width row). Header has no box and no buttons: logo and menu written straight on the background in dark letterpress text (`.nv-navtxt`, `light` prop for the dark Vrindavan hero). Home hero (`.nv-hero--full`), phone: first screen = logo+menu on top, only the ribbon in the middle (top to bottom, no strips), and at the bottom, together in `.nv-hstack`: one-line headline, the heart picture (blood dots flow in along the branches to the heart; the beat leaves the heart and splits into वात/पित्त/कफ waves that move away from the heart) (`src/nv/HeartPulse.jsx`, original SVG, `.nvh-*` animation in nv.css) and two small side-by-side amber 3D buttons OPD / वीडियो परामर्श (no fee on them; ₹500 is shown inside, on the appointment and consult pages); the line "तीन उँगलियों से…" comes after, on scroll. Home clinic cards are cream plaques (`.nv-plaque`; Vrindavan logo uses the transparent `logo-vrindavan-swasthya-seva-kendra-t.png`). Footer is deep green with Home/About/Quiz/Blog/Contact links; on content pages it leaves room for the chat button (`<SiteFooter chat />`). Links to the online consultation end in `?from=site` (the web app then shows the website's colours).
- Hindi first and bold; English smaller, not bold.
- Therapy name spelling: "विद्धकर्म" (correct Ayurvedic name).
- Org cards (Pharmacy / Gurukul / Trust) only on About Us. No Gallery / Dosha Diet on home or menus.
- Sister sites: Gurukul = nadivaidya.com (Shopify), Pharmacy = nadivaidyapharmacy.com, Trust = nadivaidyatrust.com (repo `nadivaidya-trust`, own CLAUDE.md, auto-deploys on push to its main).

## Pending
- Make this repo Private; confirm the developer changed the DB password (old one is in git history).
- HD replacement photo for Viddhakarma with correct spelling on the board.
