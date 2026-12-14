# Deployment & Analytics Guide (Cloudflare Pages + GitHub)

## 1. Connect Repository to GitHub

This workspace is configured with remote `origin` -> `https://github.com/devcoder0909/trends.git`.

To push your commits:
```bash
git add .
git commit -m "feat: build static-first Odisha college discovery directory"
git push origin main
```

## 2. Deploy on Cloudflare Pages (Free Tier)

1. Log in to **Cloudflare Dashboard** -> **Workers & Pages** -> **Create** -> **Pages** -> **Connect to Git**.
2. Select repository `devcoder0909/trends` (`main` branch).
3. Configure build settings:
   - **Framework preset**: `Next.js (Static HTML Export)`
   - **Build command**: `npm run build`
   - **Build output directory**: `out`
   - **Node version environment variable**: `NODE_VERSION = 22`
4. Set environment variables in Cloudflare Pages -> **Settings** -> **Environment variables**:
   - `SITE_URL=https://odisha.collegesdirectory.in` (or your `.pages.dev` / custom domain URL)
   - `NEXT_PUBLIC_SITE_NAME=Odisha College Directory`
5. Security headers and caching rules are automatically applied from `public/_headers`.

## 3. Search Console, Bing Webmaster & GA4 Setup

Add the following optional environment variables in Cloudflare Pages (and `.env` locally) without committing secrets:

- `NEXT_PUBLIC_GSC_VERIFICATION`: Google Search Console HTML tag verification token
- `NEXT_PUBLIC_BING_VERIFICATION`: Bing Webmaster Tools `msvalidate.01` verification token

After deploying, submit `https://<your-domain>/sitemap.xml` in Google Search Console and Bing Webmaster Tools.
