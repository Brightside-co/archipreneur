# Archipreneur Mind · Website V1.3

Personal brand site for **Heba Mootassem**, architect, Doha.
Static HTML, CSS and JavaScript. No build step, no dependencies, no external calls. Ready for GitHub Pages.

Site by Brightside · November 2026

---

## 1. File structure

```
index.html          Home
about.html          About (story, timeline, process, beyond the work)
services.html       Five services with public rates
work.html           Project grid with category filter
credentials.html    Education, awards, competitions, press, collaborators
contact.html        Enquiry form and contact details
404.html            Not-found page (GitHub Pages serves it automatically)
sitemap.xml         For Google Search Console
robots.txt          Allows indexing, points to the sitemap
.nojekyll           Tells GitHub Pages to serve files as-is
assets/
  css/style.css     One stylesheet for the whole site
  js/main.js        Mobile menu, Work filter, enquiry form
  fonts/            Cormorant Garamond + DM Sans (self-hosted .woff2)
  images/           Every image as .webp + .jpg fallback, SEO-named
  icons/            Favicon (SVG + PNG), Apple touch icon, 512px icon
```

Header, mobile menu and footer are identical on every page. If a nav link or contact detail changes, update it on all 7 HTML files.

## 2. Deploy to GitHub Pages

1. Create a repository, for example `archipreneur-mind`.
2. Upload **the contents** of this folder to the root of the repository.
3. Settings → Pages → Source: *Deploy from a branch* → Branch: `main` → Folder: `/ (root)` → Save.
4. The site goes live in 1–2 minutes at `https://<username>.github.io/archipreneur-mind/`.

## 3. Custom domain: archi-preneur.co

At the domain registrar, add:

| Type | Host | Value |
|---|---|---|
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| CNAME | www | `<username>.github.io` |

Then: Settings → Pages → Custom domain → `archi-preneur.co` → Save. Wait for the DNS check, then tick **Enforce HTTPS**.

Canonical URLs, Open Graph tags, structured data and the sitemap all assume `https://archi-preneur.co`. If the domain changes, find and replace that string across all files.

After launch: add the site in Google Search Console and submit `sitemap.xml`.

## 4. Enquiry form

GitHub Pages cannot send email, so the form works in one of two ways. Set this on the `<form id="enquiry">` tag in `contact.html`:

- **Default, no setup (`data-endpoint=""`):** on submit, the visitor's email app opens with the enquiry pre-filled to `heba.mootassem@archi-preneur.co`.
- **Recommended:** create a free form at formspree.io and paste its URL, for example `data-endpoint="https://formspree.io/f/xxxxxxx"`. Enquiries then arrive by email and the visitor stays on the page.

## 5. Images

- Every image exists twice: `.webp` (served to modern browsers) and `.jpg` (fallback).
- File names describe the content, which helps search ranking, for example `lusail-villa-living-room-interior-design.jpg`.
- Every image has descriptive alt text, set width and height (no layout shift), and lazy loading. The first image on each page loads with priority.
- **To replace an image:** export the new photo at 1400–1800 px wide, save both a `.jpg` and a `.webp` with the **same file name** as the one being replaced, and overwrite them in `assets/images/`.

## 6. SEO included

- Unique title and meta description per page
- Canonical URL per page
- Open Graph and Twitter card tags, with a 1200×630 share image
- Structured data on the home page: Person (Heba Mootassem) and ProfessionalService (Archipreneur Mind)
- Semantic headings: one H1 per page
- `sitemap.xml`, `robots.txt`, a `noindex` 404 page
- Self-hosted fonts with `font-display: swap`, and key fonts preloaded

## 7. Content rules (keep when editing)

- Private clients are named by project type and location only. The Sheikha Moza beach villa is the agreed exception.
- Flo Cafe is always presented as a design proposal, never as built.
- Landmark projects state Heba's role (team member, not lead designer).
- Fragmented Mirrors is a competition proposal that Heba contributed to.
- No reference to the Luxury Convoy interview.
- Floral & Events is offered through F&H Roses (co-owned).

## 8. Open items for Heba

1. Keep the name "H.H. Sheikha Moza" on the beach villa, or anonymise as "Private Beach Residence" (as in the portfolio)
2. Ownership of IMG_5793 (Maha Al Hajri) and IMG_9637 (Dr Mazen); neither is on the site
3. Fragmented Mirrors: year
4. Private residence (concrete shell to finished): year (shows "Recent")
5. Confirm the Oman award = Al Khuwair Development Company Design Competition, 2nd Place, 2004
6. Copy approval (Home sub-line, About statement, "How a project grows" intro, Services intro)
7. Read and approve the Privacy Policy and Terms of Use
8. Brightside to confirm United Construction dates (portfolio/site 2011–18 vs healthcare CVs 2014–24)
