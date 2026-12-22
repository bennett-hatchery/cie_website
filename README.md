# Bennett University CIE — Hatchery Website & CMS

Centre for Innovation & Entrepreneurship (CIE) website and `/dashboard` Admin CMS, built with **React 18 + TypeScript + Tailwind CSS + Vite**, powered on the edge by **Cloudflare Pages Functions** and **Cloudflare D1** ($0/month free tier).

## Local Development

```bash
npm install
cp .dev.vars.example .dev.vars   # fill in SESSION_SECRET, ADMIN_EMAIL, ADMIN_PASSWORD
npm run cf:migrate:local         # create local D1 tables and seed initial data
npm run build                    # typecheck frontend + functions and build dist/
npm run cf:dev                   # start Cloudflare Pages + D1 locally
```

## Deploying to Cloudflare Pages (Free) with GitHub Auto-Updates

1. **Create a D1 Database (once):**
   - In Cloudflare Dashboard → **Storage & Databases → D1 SQL Database → Create** (name: `cie-website-db`), **or** run:
     ```bash
     npx wrangler d1 create cie-website-db
     ```
   - Update `database_id` in `wrangler.toml` with your new D1 database ID, then apply migrations remotely:
     ```bash
     npm run cf:migrate:remote
     ```
2. **Connect GitHub Repository in Cloudflare Pages:**
   - Go to **Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git**.
   - Select `bennett-hatchery/cie_website` and branch `main`.
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
3. **Configure Bindings & Secrets (Cloudflare Pages → Settings):**
   - **Functions → D1 database bindings:** Variable name `DB` → select `cie-website-db` (for both Production & Preview).
   - **Environment variables (Production & Preview):**
     - `SESSION_SECRET` (32+ char random secret, encrypted)
     - `ADMIN_EMAIL` (admin login email; auto-provisions first admin on initial login)
     - `ADMIN_PASSWORD` (admin login password, encrypted)
     - `BHIMS_BASE_URLS` (`https://bhims.bennett.edu.in,https://bennett-hatchery-crm.vercel.app`)
4. **Automatic Updates:**
   - Every push to `main` automatically triggers a Cloudflare Pages build and updates the live deployment.
   - Pull requests automatically receive preview URLs.
