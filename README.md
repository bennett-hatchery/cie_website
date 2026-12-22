# Bennett University CIE — Hatchery Website & CMS

Centre for Innovation & Entrepreneurship (CIE) website and `/dashboard` Admin CMS, built with **React 18 + TypeScript + Tailwind CSS + Vite**, powered on the edge by **Cloudflare Workers (with Static Assets)** and **Cloudflare D1** (`$0/month` free tier).

## Local Development

```bash
npm install
cp .dev.vars.example .dev.vars   # fill in SESSION_SECRET, ADMIN_EMAIL, ADMIN_PASSWORD
npm run cf:migrate:local         # create local D1 tables and seed initial data
npm run build                    # typecheck frontend + worker and build dist/
npm run cf:dev                   # start Cloudflare Worker + D1 locally
```

## Deploying to Cloudflare (Free) with GitHub Auto-Updates

1. **Create & Seed D1 Database (once):**
   - Run `npx wrangler d1 create cie-website-db` (or create `cie-website-db` in Cloudflare Dashboard → **Storage & Databases → D1 SQL Database**).
   - Set `database_id` in `wrangler.toml`, then apply migrations remotely:
     ```bash
     npm run cf:migrate:remote
     ```
2. **Connect GitHub Repository in Cloudflare Workers:**
   - In **Cloudflare Dashboard → Workers & Pages → Create → Import a repository**, select **`bennett-hatchery/cie_website`** (branch `main`).
   - **Build command:** `npm run build`
   - **Deploy command:** `npx wrangler deploy`
3. **Configure Secrets & Variables (Worker → Settings → Variables and Secrets):**
   - `SESSION_SECRET` (32+ char random secret)
   - `ADMIN_EMAIL` (admin login email; auto-provisions first admin on initial login)
   - `ADMIN_PASSWORD` (admin login password)
   - `BHIMS_BASE_URLS` (`https://bhims.bennett.edu.in,https://bennett-hatchery-crm.vercel.app`)
   - Verify the D1 binding `DB` → `cie-website-db` is linked under **Settings → Bindings**.
4. **Automatic Updates:**
   - Every push to `main` automatically rebuilds `dist/` + `src/worker.ts` and updates the live Cloudflare deployment.
