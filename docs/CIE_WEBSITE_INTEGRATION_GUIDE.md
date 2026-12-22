# CIE Website Integration Guide: BHIMS Internships Pipeline

**Target CIE Page:** `https://cie.bennett.edu.in/opportunities/internships`  
**BHIMS Source Endpoint:** `GET <BHIMS_BASE_URL>/api/public/internships`  
**Audience:** Agent / Developer implementing the CIE Website side of the pipeline

---

## 1. Overview of What Was Built in BHIMS

BHIMS now includes a complete **Intern Hiring Request & CIE Publishing Pipeline** (`supabase/migrations/0025_internships_and_team.sql`, `src/lib/api/internships.ts`, `src/app/dashboard/internships/`, and `src/app/api/public/internships/route.ts`):

1. **Startup Submission:** A startup founder creates an intern hiring request from their BHIMS dashboard (`/dashboard/internships`). It starts with `status = 'pending_approval'` and is **not** exposed publicly.
2. **Admin/Staff Approval:** A BHIMS Admin or Staff member reviews the request in BHIMS and clicks **Approve & Publish to CIE**, setting `status = 'approved_live'` and recording `approved_at`.
3. **Automatic Deadline & Direct Closure Handling:**
   - Every opportunity has a required `deadline_at` (`TIMESTAMPTZ`).
   - Founders can **directly close** any of their own openings from their BHIMS dashboard at any time (without Admin approval), setting `status = 'closed'`.
   - The BHIMS public feed **only** returns opportunities where `status = 'approved_live'` **AND** `deadline_at > now()`. Expired or closed listings automatically disappear from the feed.
4. **Hired Intern Tracking (BHIMS-side):** Founders record hired interns against each opening in BHIMS (`internship_hires` + optional sync to `startup_team_members`). The CIE website does **not** need to handle applications or hire forms—it simply links out to `apply_url`.

---

## 2. BHIMS Public API Contract

### Endpoint
```http
GET https://<BHIMS_DOMAIN>/api/public/internships
```
*(For local testing against BHIMS running locally: `http://localhost:3000/api/public/internships`)*

### CORS & Caching Headers (Already Enabled in BHIMS)
`src/app/api/public/internships/route.ts` is excluded from BHIMS auth redirects in `src/proxy.ts` and returns:
- `Access-Control-Allow-Origin: *`
- `Access-Control-Allow-Methods: GET, OPTIONS`
- `Access-Control-Allow-Headers: Content-Type`
- `Cache-Control: public, s-maxage=60, stale-while-revalidate=120`

`OPTIONS` preflight requests return `204 No Content` with the same CORS headers, so both **client-side `fetch()`** from `https://cie.bennett.edu.in` and **server-side `fetch()`** (SSR / ISR / Route Handler) work seamlessly.

### JSON Response Shape
```json
{
  "opportunities": [
    {
      "id": "uuid",
      "badge": "PARTNER INTERNSHIP",
      "title": "Paid Internship Opportunity",
      "overview": "Detailed description of the startup and internship role...",
      "positions": ["Marketing", "Software Development", "Data Science"],
      "compensation_type": "paid",
      "stipend_label": "Paid Internship",
      "location": "Greater Noida, Uttar Pradesh",
      "apply_url": "https://forms.gle/...",
      "openings_count": 3,
      "deadline_at": "2026-12-31T00:00:00.000Z",
      "approved_at": "2026-12-14T09:15:00.000Z",
      "startup": {
        "id": "uuid",
        "name": "Tripzy",
        "sector": "TravelTech",
        "website_url": "https://example.com",
        "logo_url": "https://<BHIMS_DOMAIN>/api/storage/image?path=logos%2Fstartups%2F..."
      }
    }
  ],
  "count": 1,
  "generated_at": "2026-12-14T09:20:00.000Z"
}
```

### Field Reference
| Field | Type | Usage on CIE Website |
| --- | --- | --- |
| `id` | `string` | Unique key for React list & modal state |
| `badge` | `string` | Card/modal pill badge (currently `"PARTNER INTERNSHIP"`) |
| `title` | `string` | Opportunity headline |
| `overview` | `string` | Short preview on card (`line-clamp-2`/`3`), full text in **"Read More"** modal |
| `positions` | `string[]` | Role/skill chips (e.g., `Marketing`, `Software Development`, `Data Science`) |
| `compensation_type` | `'paid' \| 'unpaid' \| 'performance_based'` | Optional filter/badge category |
| `stipend_label` | `string` | Displayed under **COMPENSATION / STIPEND** |
| `location` | `string` | Displayed top-right / under startup name (e.g., `India`, `Greater Noida`) |
| `apply_url` | `string` | Target for **Apply** / **Apply Now** button (`https://...` or `mailto:...`). Always validate scheme (`https://`, `http://`, `mailto:`) before rendering `href`. |
| `openings_count` | `number` | Number of open seats |
| `deadline_at` | `string` (ISO 8601) | Format as `"Closes <Month Day, Year>"` (or `"Open"` badge while `new Date(deadline_at) > new Date()`) |
| `startup.name` | `string` | Venture name |
| `startup.logo_url` | `string \| null` | Absolute URL pointing to BHIMS `/api/storage/image?path=...` (already CORS-accessible & cached) |
| `startup.website_url` | `string \| null` | Optional external venture website link |

---

## 3. What to Implement on the CIE Website (`cie.bennett.edu.in`)

### Step 1: Configure Environment Variable
Add the BHIMS base URL to the CIE project's environment variables (e.g., `.env.local` / hosting env):
```env
NEXT_PUBLIC_BHIMS_API_URL=https://<BHIMS_PRODUCTION_DOMAIN>
# For local development with BHIMS running on port 3000:
# NEXT_PUBLIC_BHIMS_API_URL=http://localhost:3000
```

### Step 2: Fetch Live Opportunities (Recommended: Client + Revalidation or Server Fetch)
- **Option A — Client-side fetch** (reflects BHIMS approvals and founder direct-closures within ~60s):
  ```ts
  const baseUrl = process.env.NEXT_PUBLIC_BHIMS_API_URL;
  const res = await fetch(`${baseUrl}/api/public/internships`, {
    method: 'GET',
    headers: { 'Content-Type': 'application/json' },
  });
  const data = await res.json(); // { opportunities, count, generated_at }
  ```
- **Option B — Next.js Server Component / ISR (`next: { revalidate: 60 }`)**:
  - Fetches `${process.env.BHIMS_API_URL}/api/public/internships` on the server with `next: { revalidate: 60 }` so the CIE page loads immediately with SSR and stays fresh within 1 minute of any Admin approval or Founder direct-close in BHIMS.
- **Note on Hardcoded Static Entries (e.g., existing Tripzy card):**
  - Merge or replace any static/hardcoded entries with `data.opportunities` (deduplicating by startup/title if keeping any legacy static items during transition).
  - Update the **"Showing X active positions"** counter dynamically using `opportunities.length`.

### Step 3: Map Fields to the CIE Card & Modal UI
- **Opportunity Card**:
  - Top-left pill: `opportunity.badge` (`PARTNER INTERNSHIP`)
  - Top-right status: Calendar icon + `Closes ${formatDate(opportunity.deadline_at)}`
  - Startup header: `opportunity.startup.logo_url` (with fallback building icon on error), `opportunity.startup.name`, and `opportunity.location`
  - Title: `opportunity.title`
  - Description snippet: `opportunity.overview` (truncated cleanly)
  - Tags: `opportunity.positions.map(...)`
  - Compensation block: `opportunity.stipend_label`
  - Buttons: **Read More →** (opens detail modal) and **Apply** (`<a href={safeApplyUrl} target="_blank" rel="noopener noreferrer">`)
- **Detail Modal ("Read More")**:
  - Badge + Deadline status
  - Startup logo, name, and location
  - Full title (optionally `${opportunity.title} — ${opportunity.positions.join(', ')}`)
  - Compensation & Stipend (`opportunity.stipend_label`) + Application Deadline (`formatDate(opportunity.deadline_at)`) + Openings (`opportunity.openings_count`)
  - Available Positions chips (`opportunity.positions`)
  - Full Overview (`opportunity.overview`)
  - Footer: **Close** button and **Apply Now** external link (`opportunity.apply_url`)

### Step 4: Image Loading & CORS Notes
- If using Next.js `<Image />` on CIE for `startup.logo_url`, add the BHIMS domain (and `localhost` for local testing) to `images.remotePatterns` in CIE's `next.config.*`, **or** use a standard `<img>` tag with `onError` fallback.
- If BHIMS later restricts `Access-Control-Allow-Origin` from `*` to specific origins, ensure `https://cie.bennett.edu.in` (and `http://localhost:*` for dev) is in the allowlist in BHIMS `src/app/api/public/internships/route.ts`. Currently BHIMS allows `*` for this read-only public endpoint, so no extra CORS changes are needed to connect immediately.

---

## 4. End-to-End Verification Checklist (Once Both Sides Are Connected)

1. In BHIMS (`/dashboard/internships`), log in as a Startup Founder and submit a new Intern Hiring Request with a future deadline.
2. Confirm it **does not** appear on `https://cie.bennett.edu.in/opportunities/internships` while `pending_approval`.
3. In BHIMS, log in as Admin and click **Approve & Publish to CIE**.
4. Refresh `https://cie.bennett.edu.in/opportunities/internships` (wait up to 60s if cached) and verify the card, startup logo, tags, stipend, deadline, **Read More** modal, and **Apply Now** link render accurately.
5. In BHIMS, log back in as the Startup Founder and click **Close Opening** (without Admin approval).
6. Refresh the CIE page and confirm the closed listing disappears from the active list.
