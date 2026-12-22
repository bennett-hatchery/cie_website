export interface ExternalOpportunity {
  id: number | string;
  name: string;
  eligibility: string;
  deadline: string;
  description?: string | null;
  amount: string | null;
  link: string;
  category: string;
  agency?: string;
  created_at?: string;
  isFlagship?: boolean;
}

export interface FundingOpportunity {
  id: number | string;
  name: string;
  eligibility: string;
  deadline: string;
  amount: string;
  link: string;
  category: string;
  description?: string | null;
  created_at?: string;
}

export interface JobOpening {
  id: number | string;
  title: string;
  type: string;
  company: string;
  logo?: string | null;
  location?: string | null;
  duration?: string | null;
  stipend?: string | null;
  deadline?: string | null;
  deadline_at?: string | null;
  apply_link?: string | null;
  description?: string | null;
  created_at?: string;
  source?: "bhims" | "local";
  badge?: string | null;
  positions?: string[] | null;
  compensation_type?: "paid" | "unpaid" | "performance_based" | string | null;
  openings_count?: number | null;
  website_url?: string | null;
  sector?: string | null;
}

/**
 * Allow only safe navigation schemes (https, http, mailto, or app-relative paths).
 */
export function sanitizeExternalUrl(url?: string | null): string | null {
  if (!url || typeof url !== "string") return null;
  const trimmed = url.trim();
  if (!trimmed || trimmed === "#") return null;
  if (trimmed.startsWith("/")) return trimmed;
  if (/^(https?:|mailto:)/i.test(trimmed)) return trimmed;
  return null;
}

export interface BhimsOpportunityPayload {
  id: string;
  badge?: string | null;
  title?: string | null;
  overview?: string | null;
  positions?: string[] | null;
  compensation_type?: "paid" | "unpaid" | "performance_based" | string | null;
  stipend_label?: string | null;
  location?: string | null;
  apply_url?: string | null;
  openings_count?: number | null;
  deadline_at?: string | null;
  approved_at?: string | null;
  startup?: {
    id?: string;
    name?: string | null;
    sector?: string | null;
    website_url?: string | null;
    logo_url?: string | null;
  } | null;
}

function formatBhimsDeadline(deadlineAt?: string | null): string | null {
  if (!deadlineAt) return null;
  const parsed = new Date(deadlineAt);
  if (isNaN(parsed.getTime())) return deadlineAt;
  return `Closes ${parsed.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  })}`;
}

export function mapBhimsOpportunity(opp: BhimsOpportunityPayload): JobOpening {
  const badge = opp.badge || "PARTNER INTERNSHIP";
  const compLabel =
    opp.stipend_label ||
    (opp.compensation_type === "unpaid"
      ? "Unpaid Internship"
      : opp.compensation_type === "performance_based"
        ? "Performance-Based Stipend"
        : "Paid Internship");

  return {
    id: `bhims-${opp.id}`,
    source: "bhims",
    badge,
    title: opp.title || "Internship Opportunity",
    type: badge.toLowerCase().includes("partner") ? "external" : "internal",
    company: opp.startup?.name || "Partner Startup",
    logo: sanitizeExternalUrl(opp.startup?.logo_url),
    location: opp.location || null,
    duration: null,
    stipend: compLabel,
    compensation_type: opp.compensation_type || null,
    deadline: formatBhimsDeadline(opp.deadline_at),
    deadline_at: opp.deadline_at || null,
    apply_link: sanitizeExternalUrl(opp.apply_url),
    description: opp.overview || null,
    positions: Array.isArray(opp.positions) ? opp.positions.filter(Boolean) : [],
    openings_count: typeof opp.openings_count === "number" ? opp.openings_count : null,
    website_url: sanitizeExternalUrl(opp.startup?.website_url),
    sector: opp.startup?.sector || null,
    created_at: opp.approved_at || undefined,
  };
}

function jobDedupeKey(job: Pick<JobOpening, "company" | "title">): string {
  const cleanTitle = (job.title || "").split("—")[0].trim().toLowerCase().replace(/\s+/g, " ");
  const normCompany = (job.company || "").trim().toLowerCase().replace(/\s+/g, " ");
  if (!cleanTitle && !normCompany) return "";
  return `${normCompany}::${cleanTitle}`;
}

export function mergeBhimsAndLocalJobs(
  bhimsJobs: JobOpening[],
  localJobs: JobOpening[]
): JobOpening[] {
  const seen = new Set<string>();
  const merged: JobOpening[] = [];

  for (const item of bhimsJobs) {
    const key = jobDedupeKey(item);
    if (key) seen.add(key);
    merged.push(item);
  }

  for (const item of localJobs) {
    if (item.source === "bhims") continue;
    const key = jobDedupeKey(item);
    if (key && seen.has(key)) continue;
    merged.push(item);
  }

  return merged;
}

export interface NoticeItem {
  badge: string;
  text: string;
  link: string;
}

export interface PopupFeedItem {
  id: string;
  badge: string;
  metaRight: string;
  title: string;
  description?: string | null;
  link: string;
  logo?: string | null;
  kind: "flagship" | "external" | "internship";
}

export const bennovateOpportunity: ExternalOpportunity = {
  id: "bennovate-5.0",
  name: "BENNOVATE 5.0 — Global Summit on Inclusive Entrepreneurship",
  agency: "Bennett University",
  category: "Flagship Summit",
  amount: "Global University Alliance & VC Pitching",
  deadline: "25–27 Feb 2027",
  description: "Flagship international assembly on inclusive entrepreneurship, pitching & innovation.",
  eligibility: "Open to student founders, researchers, startup ventures, academic partners & ecosystem delegates.",
  link: "/events/Bennovate",
  isFlagship: true,
};

export const defaultExternalOpps: ExternalOpportunity[] = [
  {
    id: 1,
    name: "Startup Pitching Opportunity | FICCI’s 99th AGM 2026",
    agency: "FICCI 99th AGM 2026",
    category: "Pitch Competition",
    amount: "VC Investment & Strategic Partnerships",
    deadline: "31 October 2026",
    description: "Startup pitching opportunity organised at FICCI’s 99th Annual General Meeting (AGM) in New Delhi. Selected startups pitch directly to leading Venture Capital Funds (VCs), Angel Investors, and Family Offices.",
    eligibility: "DPIIT-recognised startups with innovative product/technology, working prototype or market traction across AI, Deeptech, Healthtech, Defence, Drones & Robotics, Agritech & Multisector Innovations.",
    link: "https://meet.ficci.in/pitch-app/"
  },
  {
    id: 2,
    name: "National Startup Awards 2026 (NSA 6.0) – DPIIT",
    agency: "DPIIT, Govt. of India",
    category: "National Award & Grant",
    amount: "₹25 Lakhs Cash Prize per Category",
    deadline: "20 November 2026",
    description: "DPIIT, Government of India, has launched the 6th edition of the National Startup Awards (NSA 6.0) to recognise startups demonstrating excellence in innovation, scalability, sustainability, and socio-economic impact across 20 sectoral categories.",
    eligibility: "Indian startups demonstrating innovation, scalability, sustainability, and socio-economic impact across 20 sectoral & 3 special categories. Special recognition for Women-Led Startups and Student Innovators.",
    link: "https://www.startupindia.gov.in/content/sih/en/nsa2026.html"
  },
  {
    id: 3,
    name: "GENESIS Investor Connect Series – MeitY Startup Hub (MSH) & ASSOCHAM",
    agency: "MeitY Startup Hub & ASSOCHAM",
    category: "Investor Connect",
    amount: "VC & Angel Investment / Strategic Partnerships",
    deadline: "City-wise (Nov 2026 – Feb 2027)",
    description: "MeitY Startup Hub (MSH), in collaboration with ASSOCHAM, invites applications from DeepTech and innovation-driven startups across India for the GENESIS Investor Connect Series. Facilitates direct engagement with Venture Capital funds, angel investors, and family offices.",
    eligibility: "Startups in DeepTech & Emerging Technologies (Electronics & Digital, QuantumTech, DefenceTech, CyberTech, Robotics, EVs, CleanTech, SpaceTech, HealthTech, Advanced Manufacturing) and High-Growth Sectors.",
    link: "https://mshportal.meity.gov.in/ext/survey/18218/apply"
  },
  {
    id: 4,
    name: "Investor Demo Day 2026 | Sharda Launchpad & MeitY GENESIS",
    agency: "Sharda Launchpad & GENESIS",
    category: "Investor Demo Day",
    amount: "Raising ₹20 Lakhs to ₹25 Crores",
    deadline: "17 November 2026",
    description: "Sharda Launchpad Federation is organising an exclusive Investor Demo Day on 10–11 December 2026 in Delhi for Pre-seed to Pre-Series A startups raising INR 20 lakh to INR 25 crore. Pitch directly to leading investors: FAAD Capital, Indian Angel Network, Transition VC, and more.",
    eligibility: "Pre-seed to Pre-Series A startups. DeepTech startups: TRL 6 or above with patented or patent-filed technology. All sectors: Early traction or at least 6 months of revenue.",
    link: "https://slp.accubate.app/SlpPitchDayNov2026"
  },
  {
    id: 5,
    name: "UP AI Samadhan Hackathon – Centre For e-Governance, Govt. of Uttar Pradesh",
    agency: "CeG • Govt. of Uttar Pradesh",
    category: "AI Hackathon & Govt. Pilot",
    amount: "₹2,00,000 Cash Prize + UP Govt. Pilot",
    deadline: "24 November 2026",
    description: "Under the UP AI Mission, the Department of IT & Electronics, Government of Uttar Pradesh, through the Centre for e-Governance (CeG) and in partnership with Paytm, invites startups with innovative AI-based solutions to address real governance challenges across Tourism, Health, and Policing.",
    eligibility: "Startups registered in Uttar Pradesh participating in teams of 2 to 5 members with an AI-based working Proof of Concept (PoC) addressing government challenges.",
    link: "https://upite.gov.in/ceg/Pages/AI-Samadhan-Hackathon"
  },
  {
    id: 6,
    name: "AI Kaushal Hackathon – Dept of IT & Electronics, Govt. of UP & InMobi",
    agency: "Dept of IT & Electronics, Govt. of UP & InMobi",
    category: "AI Hackathon & Govt. Deployment",
    amount: "₹5,00,000 Prize Pool + UP Govt. Deployment",
    deadline: "20 November 2026",
    description: "The Department of IT & Electronics, Government of Uttar Pradesh, and InMobi are organising the AI Kaushal Hackathon, a 24-hour hackathon focused on developing AI solutions for citizens across Tourism, IT, Sports, Revenue, and Employment.",
    eligibility: "Students and startups in Uttar Pradesh may apply individually or in teams of up to four members.",
    link: "https://www.inmobi.com/ai-kaushal"
  },
  {
    id: 7,
    name: "BRIT India Ventures — 14-Day UK Immersion Program (MBCIE & BCU)",
    agency: "MBCIE • Ludhiana Angels Network • BCU",
    category: "Global Immersion",
    amount: "£2,950 Fee + ₹1,999 Reg • 14-Day UK Immersion",
    deadline: "20 December 2026",
    description: "Joint initiative by Munjal BCU Centre of Innovation & Entrepreneurship (MBCIE), Ludhiana Angels Network (LAN), and Birmingham City University (BCU). Cohort 1 (29 Jan – 13 Feb 2027) immerses strictly 12 founders across London & Birmingham—featuring visits to STEAMhouse BCU, Cadbury World, Robinson PLC, Cooksongold, NHS Foundation Trust, UK IPO, Edgbaston Cricket Ground, and Buckingham Palace, pitches to UK investors & Indian diaspora, Official BCU Certificate, UK visa invitation letters, pre-departure briefing, and executive welcome kit.",
    eligibility: "Ambitious Indian startups & aspiring entrepreneurs looking to build scalable businesses, pitch to UK investors & Indian diaspora, and explore global growth (Strictly 12 Founders).",
    link: "https://britindiaventures.com/#apply"
  }
];

export const defaultJobOpenings: JobOpening[] = [
  {
    id: 1,
    title: "Paid Internship Opportunity — Marketing, Software Development & Data Science",
    type: "external",
    company: "Tripzy",
    logo: "/opportunities/tripzy-logo.png",
    location: "India",
    duration: null,
    stipend: "Paid Internship",
    deadline: "Open / Rolling",
    apply_link: "https://tripzy.tech/careers",
    description: "Tripzy: India's AI powered travel planning and concierge platform for personalized travel experiences. We’re on a mission to make Indian travel effortless and reimagined for India's next generation of explorers. Available positions: Marketing, Software Development, Data Science.",
  }
];

/**
 * Check if an opportunity deadline has not crossed (with 24-hour grace period).
 */
export function isOpportunityActive(deadlineStr?: string | null): boolean {
  if (!deadlineStr) return true;
  const cleanStr = deadlineStr
    .trim()
    .replace(/^closes\s+/i, "")
    .replace(/(\d+)(st|nd|rd|th)\b/gi, "$1");
  if (!cleanStr) return true;

  // Rolling, open, ongoing applications are always active
  if (/rolling|open|ongoing|tbd|announced soon/i.test(cleanStr)) {
    return true;
  }

  const now = new Date();
  let targetDate: Date | null = null;

  // Direct ISO/standard parse if not a dash/hyphen date range
  const directTimestamp = Date.parse(cleanStr);
  if (!isNaN(directTimestamp) && !/[a-z]{3,}\s*[–—-]/i.test(cleanStr)) {
    targetDate = new Date(directTimestamp);
  } else {
    // Check if it's a day range like "25–27 Feb 2027" or "25-27 February 2027"
    const dayRangeMatch = cleanStr.match(/\d{1,2}\s*[–—-]\s*(\d{1,2})\s+([A-Za-z]+)\s+(\d{4})/);
    if (dayRangeMatch) {
      const endDay = parseInt(dayRangeMatch[1], 10);
      const monthStr = dayRangeMatch[2];
      const year = parseInt(dayRangeMatch[3], 10);
      const parsed = Date.parse(`${monthStr} ${endDay}, ${year}`);
      if (!isNaN(parsed)) {
        targetDate = new Date(parsed);
      }
    }

    if (!targetDate) {
      // Range like 'Nov 2026 – Feb 2027' or 'City-wise (Nov 2026 – Feb 2027)'
      const rangeMatch = cleanStr.match(/[–—-]\s*([A-Za-z0-9\s,]+)\)?$/);
      const dateToParse = rangeMatch ? rangeMatch[1].trim() : cleanStr.replace(/[()]/g, " ").trim();

      const timestamp = Date.parse(dateToParse);
      if (!isNaN(timestamp)) {
        targetDate = new Date(timestamp);
      } else {
        const match = dateToParse.match(/(\d{1,2})\s+([A-Za-z]+)\s+(\d{4})/);
        if (match) {
          const day = parseInt(match[1], 10);
          const monthStr = match[2];
          const year = parseInt(match[3], 10);
          const parsed = Date.parse(`${monthStr} ${day}, ${year}`);
          if (!isNaN(parsed)) {
            targetDate = new Date(parsed);
          }
        } else {
          const myMatch = dateToParse.match(/([A-Za-z]+)\s+(\d{4})/);
          if (myMatch) {
            const monthStr = myMatch[1];
            const year = parseInt(myMatch[2], 10);
            const m = new Date(`${monthStr} 1, 2000`).getMonth();
            if (!isNaN(m)) {
              targetDate = new Date(year, m + 1, 0, 23, 59, 59);
            }
          }
        }
      }
    }
  }

  if (!targetDate || isNaN(targetDate.getTime())) {
    return true;
  }

  // End of deadline date + 1 full day grace (24 hours)
  const expirationTime = new Date(targetDate).setHours(23, 59, 59, 999) + 24 * 60 * 60 * 1000;
  return now.getTime() <= expirationTime;
}

/**
 * Partition any deadline-bearing list into active vs expired/past items, sorted newest first.
 */
export function sortLatestFirst<T extends { id?: number | string; created_at?: string }>(items: T[]): T[] {
  return [...items].sort((a, b) => {
    const timeA = a.created_at ? new Date(a.created_at).getTime() : 0;
    const timeB = b.created_at ? new Date(b.created_at).getTime() : 0;
    if (timeA && timeB && timeA !== timeB) return timeB - timeA;
    return (Number(b.id) || 0) - (Number(a.id) || 0);
  });
}

export function partitionByStatus<
  T extends { id?: number | string; deadline?: string | null; deadline_at?: string | null; created_at?: string }
>(
  items: T[]
): { active: T[]; expired: T[] } {
  const sorted = sortLatestFirst(items);
  const active: T[] = [];
  const expired: T[] = [];

  for (const item of sorted) {
    const activeCheck = item.deadline_at
      ? Date.parse(item.deadline_at) > Date.now()
      : isOpportunityActive(item.deadline);
    if (activeCheck) {
      active.push(item);
    } else {
      expired.push(item);
    }
  }

  return { active, expired };
}

/**
 * Resolve organization logo for job/internship entries (including built-in partner logo fallback).
 */
export function getJobLogo(job: Pick<JobOpening, "company" | "logo">): string | null {
  if (job.logo) return job.logo;
  if (job.company?.toLowerCase().includes("tripzy")) {
    return "/opportunities/tripzy-logo.png";
  }
  return null;
}

/**
 * Extract structured role positions from job title/description if listed (e.g. Marketing, Software Development, Data Science).
 */
export function getJobPositions(job: Pick<JobOpening, "title" | "description" | "positions">): string[] {
  if (Array.isArray(job.positions) && job.positions.length > 0) {
    return job.positions.map((s) => String(s).trim()).filter(Boolean);
  }
  const text = `${job.title || ""} ${job.description || ""}`;
  const match = text.match(/Available positions:\s*([^\n.]+)/i);
  if (match && match[1]) {
    return match[1]
      .split(/\s*(?:\|\||\|,|\/|,|&)\s*|\s*,\s*/)
      .map((s) => s.trim())
      .filter(Boolean);
  }
  return [];
}

/**
 * Get agency / issuing organization name
 */
export function getOpportunityAgency(opp: ExternalOpportunity): string {
  if (opp.agency) return opp.agency;
  if (opp.name.toLowerCase().includes("brit india")) {
    return "MBCIE • LAN • BCU";
  }

  const delimiterMatch = opp.name.match(/(?:–|—|\||-)\s*([^–—|-]+)$/);
  if (delimiterMatch && delimiterMatch[1].trim().length <= 45) {
    return delimiterMatch[1].trim();
  }

  return opp.category || "Official Call";
}

/**
 * Get clean short opportunity title
 */
export function getOpportunityCleanTitle(opp: ExternalOpportunity): string {
  const parts = opp.name.split(/(?:–|—|\|)/);
  if (parts.length > 1) {
    return parts[0].trim();
  }
  return opp.name;
}

/**
 * Return only active external opportunities sorted newest first.
 */
export function getActiveAndSortedOpportunities(opps?: ExternalOpportunity[]): ExternalOpportunity[] {
  const source = (opps && opps.length > 0) ? opps : defaultExternalOpps;
  return partitionByStatus(source).active;
}

/**
 * Return only active job/internship openings sorted newest first.
 */
export function getActiveAndSortedJobs(jobs?: JobOpening[]): JobOpening[] {
  const source = (jobs && jobs.length > 0) ? jobs : defaultJobOpenings;
  return partitionByStatus(source).active;
}

/**
 * Build unified feed items for the home-page Opportunities Popup from active external opps + internships.
 */
export function buildPopupFeedItems(
  activeExternalOpps: ExternalOpportunity[],
  activeJobs: JobOpening[]
): PopupFeedItem[] {
  const items: PopupFeedItem[] = [
    {
      id: bennovateOpportunity.id.toString(),
      badge: getOpportunityAgency(bennovateOpportunity),
      metaRight: bennovateOpportunity.deadline,
      title: getOpportunityCleanTitle(bennovateOpportunity),
      description: bennovateOpportunity.description,
      link: bennovateOpportunity.link,
      kind: "flagship",
    },
  ];

  for (const opp of activeExternalOpps) {
    items.push({
      id: `ext-${opp.id}`,
      badge: getOpportunityAgency(opp),
      metaRight: opp.deadline ? `Deadline: ${opp.deadline}` : opp.category,
      title: getOpportunityCleanTitle(opp),
      description: opp.description,
      link: "/opportunities/external",
      kind: "external",
    });
  }

  for (const job of activeJobs) {
    const positions = getJobPositions(job);
    items.push({
      id: `job-${job.id}`,
      badge: `${job.company || "Partner"} • ${job.stipend || "Internship"}`,
      metaRight: job.deadline || "Open",
      title: job.company ? `${job.company} — ${job.title}` : job.title,
      description: positions.length > 0 ? `Roles: ${positions.join(" • ")}` : job.description,
      link: "/opportunities/internships",
      logo: getJobLogo(job),
      kind: "internship",
    });
  }

  return items;
}

/**
 * Build the top bar ticker notices from seed grant, Bennovate 5.0, active external opps, and active internships.
 */
export function getTopBarNotices(
  activeExternalOpps?: ExternalOpportunity[],
  activeJobs?: JobOpening[]
): NoticeItem[] {
  const activeOpps = activeExternalOpps || getActiveAndSortedOpportunities();
  const activeInternships = activeJobs || getActiveAndSortedJobs();

  const items: NoticeItem[] = [
    {
      badge: "Seed Grant",
      text: "New seed grant opportunity: Up to ₹10 Lakhs funding for high-impact ventures.",
      link: "/opportunities/internal",
    },
    {
      badge: "Bennovate 5.0",
      text: "BENNOVATE 5.0: The Global Summit on Inclusive Entrepreneurship & Innovation (25–27 Feb 2027) — Registrations Open.",
      link: "/events/Bennovate",
    },
  ];

  for (const opp of activeOpps) {
    const cleanTitle = getOpportunityCleanTitle(opp);
    const deadlinePart = opp.deadline ? ` (Deadline: ${opp.deadline})` : "";
    const amountPart = opp.amount ? ` • ${opp.amount}` : "";

    items.push({
      badge: opp.category.replace(/Hackathon.*|Award.*|Connect.*|Immersion.*/, (m) => m.trim().split(" ")[0]) || "Opportunity",
      text: `${cleanTitle}${amountPart}${deadlinePart}`,
      link: "/opportunities/external",
    });
  }

  for (const job of activeInternships) {
    const positions = getJobPositions(job);
    const rolesPart = positions.length > 0 ? ` (${positions.join(", ")})` : "";
    items.push({
      badge: job.stipend || "Internship",
      text: `${job.company || "Startup Partner"}: ${job.title}${rolesPart} — Apply Now.`,
      link: "/opportunities/internships",
    });
  }

  return items;
}
