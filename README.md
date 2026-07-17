# UB IT Services — Website

Redesigned static homepage. Pure HTML/CSS/JS, no build step required.

## Run locally
Just open `index.html` in a browser, or serve it:
```bash
npx serve .
```

## Push to GitHub

```bash
cd site
git init
git add .
git commit -m "Redesigned homepage"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

## Deploy (pick one)

### Option A — GitHub Pages (free, easiest)
1. Push the repo to GitHub (steps above).
2. On GitHub: **Settings → Pages**.
3. Under "Build and deployment", set **Source: Deploy from a branch**.
4. Branch: `main`, folder: `/ (root)` → **Save**.
5. Your site goes live at `https://<your-username>.github.io/<your-repo>/` in a minute or two.

If you want it at the root of a custom domain, add a `CNAME` file containing your domain (e.g. `ubitservices.com`) to this folder, then point your domain's DNS `A`/`CNAME` records at GitHub Pages per [GitHub's docs](https://docs.github.com/pages).

### Option B — Netlify
1. Push to GitHub first (steps above).
2. Go to [app.netlify.com](https://app.netlify.com) → **Add new site → Import an existing project**.
3. Pick your repo. Build command: leave blank. Publish directory: `/`.
4. Deploy — Netlify gives you a live URL immediately, plus free custom domain + HTTPS.

### Option C — Vercel
1. Push to GitHub first.
2. Go to [vercel.com/new](https://vercel.com/new), import the repo.
3. Framework preset: "Other". Leave build/output settings blank. Deploy.

Netlify/Vercel also support drag-and-drop deploys of this folder without git, if you want something even faster.

## What's included
- `index.html` — homepage
- `about.html`, `contact.html`
- 11 service pages: Web Development, Digital Marketing, Graphic Design, SEO, Ads, E-Commerce Marketing, Content Marketing, Brand Awareness, Digital Invitation Cards, Digital Visiting Cards, Video Making
- `assets/css/style.css` — shared design system (colors, type, components) used by every page
- `assets/js/main.js` — shared mobile menu, scroll reveal, and contact form logic

## Known gaps before this is production-ready
- The **Blog** pages (`blog.html`, `single.html`) and the **work case study** pages (`pharmacy.html`, `hotel&restatuants.html`) aren't rebuilt yet — those links will 404 until you either build them or point them at your existing live pages.
- Some service sub-pages linked from inside pages (e.g. `Technical-SEO-Audit.html`, individual graphic design categories) point to `#` placeholders since they weren't part of this redesign pass — happy to build any of these out on request.
- The contact form has no backend — it shows a confirmation message locally but doesn't actually send an email. Wire it up to a form service (Formspree, Netlify Forms) or your own backend before relying on it.
