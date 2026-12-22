import { Env } from './types';

export interface MergedJobOpening {
    id: string | number;
    source?: string;
    badge?: string;
    title: string;
    type: string;
    company: string | null;
    logo: string | null;
    location: string | null;
    duration: string | null;
    stipend: string | null;
    compensation_type?: string | null;
    deadline: string | null;
    deadline_at?: string | null;
    apply_link: string | null;
    description: string | null;
    positions?: string[];
    openings_count?: number | null;
    website_url?: string | null;
    sector?: string | null;
    created_at?: string | null;
}

interface CachedBhimsPayload {
    base_url: string | null;
    opportunities: MergedJobOpening[];
}

const DEFAULT_BHIMS_URLS = 'https://bhims.bennett.edu.in,https://bennett-hatchery-crm.vercel.app';
const BHIMS_CACHE_URL = 'https://bhims-cache.internal/v2';

function sanitizeUrl(url: unknown, allowedSchemes: string[]): string | null {
    if (typeof url !== 'string') return null;
    const trimmed = url.trim();
    if (!trimmed) return null;
    try {
        const parsed = new URL(trimmed);
        const scheme = parsed.protocol.replace(':', '').toLowerCase();
        if (!allowedSchemes.includes(scheme)) return null;
        return trimmed;
    } catch {
        return null;
    }
}

function formatDeadline(deadlineAt: string | null): string | null {
    if (!deadlineAt) return null;
    const d = new Date(deadlineAt);
    if (Number.isNaN(d.getTime())) return deadlineAt;
    return `Closes ${d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}`;
}

function mapOpportunity(opp: Record<string, any>): MergedJobOpening {
    const startup = typeof opp.startup === 'object' && opp.startup ? opp.startup : {};
    const badge = String(opp.badge ?? 'PARTNER INTERNSHIP');
    const positions = Array.isArray(opp.positions) ? opp.positions.map(String).filter(Boolean) : [];
    const deadlineAt = typeof opp.deadline_at === 'string' ? opp.deadline_at : null;
    const compensationType = opp.compensation_type ? String(opp.compensation_type) : null;

    let stipendLabel = 'Internship';
    if (typeof opp.stipend_label === 'string' && opp.stipend_label !== '') {
        stipendLabel = opp.stipend_label;
    } else if (compensationType === 'paid') {
        stipendLabel = 'Paid Internship';
    } else if (compensationType === 'unpaid') {
        stipendLabel = 'Unpaid Internship';
    } else if (compensationType === 'performance_based') {
        stipendLabel = 'Performance-Based Stipend';
    }

    return {
        id: `bhims-${opp.id ?? crypto.randomUUID()}`,
        source: 'bhims',
        badge,
        title: String(opp.title ?? 'Internship Opportunity'),
        type: badge.toLowerCase().includes('partner') ? 'external' : 'internal',
        company: String(startup.name ?? 'Partner Startup'),
        logo: sanitizeUrl(startup.logo_url, ['https', 'http']),
        location: opp.location ? String(opp.location) : null,
        duration: null,
        stipend: stipendLabel,
        compensation_type: compensationType,
        deadline: formatDeadline(deadlineAt),
        deadline_at: deadlineAt,
        apply_link: sanitizeUrl(opp.apply_url, ['https', 'http', 'mailto']),
        description: opp.overview ? String(opp.overview) : null,
        positions,
        openings_count: typeof opp.openings_count === 'number' ? opp.openings_count : null,
        website_url: sanitizeUrl(startup.website_url, ['https', 'http']),
        sector: startup.sector ? String(startup.sector) : null,
        created_at: opp.approved_at ? String(opp.approved_at) : null,
    };
}

function dedupeKey(company: string, title: string): string {
    const cleanTitle = title.split('—')[0].trim();
    const normCompany = company.trim().replace(/\s+/g, ' ').toLowerCase();
    const normTitle = cleanTitle.replace(/\s+/g, ' ').toLowerCase();
    if (!normCompany && !normTitle) return '';
    return `${normCompany}::${normTitle}`;
}

export async function fetchBhimsPayload(env: Env): Promise<CachedBhimsPayload> {
    const cache = (caches as unknown as { default?: Cache }).default;
    if (cache) {
        try {
            const hit = await cache.match(BHIMS_CACHE_URL);
            if (hit) {
                return (await hit.json()) as CachedBhimsPayload;
            }
        } catch {
            // ignore cache read failures
        }
    }

    const baseUrls = (env.BHIMS_BASE_URLS || DEFAULT_BHIMS_URLS)
        .split(',')
        .map((u) => u.trim().replace(/\/+$/, ''))
        .filter(Boolean);

    for (const baseUrl of baseUrls) {
        const endpoint = `${baseUrl}/api/public/internships`;
        try {
            const resp = await fetch(endpoint, {
                headers: { Accept: 'application/json' },
                signal: AbortSignal.timeout(4000),
            });
            if (!resp.ok) continue;
            const payload = (await resp.json()) as { opportunities?: unknown[] };
            if (!payload || !Array.isArray(payload.opportunities)) continue;

            const mapped = payload.opportunities
                .filter((item): item is Record<string, any> => Boolean(item) && typeof item === 'object')
                .map(mapOpportunity);

            const result: CachedBhimsPayload = { base_url: baseUrl, opportunities: mapped };
            if (cache) {
                await cache.put(
                    BHIMS_CACHE_URL,
                    new Response(JSON.stringify(result), {
                        headers: {
                            'Content-Type': 'application/json',
                            'Cache-Control': 'public, max-age=60',
                        },
                    })
                );
            }
            return result;
        } catch {
            // try next BHIMS base URL
        }
    }

    return { base_url: null, opportunities: [] };
}

export async function getMergedJobOpenings(env: Env): Promise<{
    jobOpenings: MergedJobOpening[];
    bhimsBaseUrl: string | null;
}> {
    const [bhims, localRows] = await Promise.all([
        fetchBhimsPayload(env),
        env.DB.prepare('SELECT * FROM job_openings ORDER BY id DESC')
            .all<MergedJobOpening>()
            .then((r) => r.results || [])
            .catch(() => [] as MergedJobOpening[]),
    ]);

    if (bhims.opportunities.length === 0) {
        return { jobOpenings: localRows, bhimsBaseUrl: bhims.base_url };
    }

    const seen = new Set<string>();
    const merged: MergedJobOpening[] = [];

    for (const item of bhims.opportunities) {
        const key = dedupeKey(item.company || '', item.title || '');
        if (key) seen.add(key);
        merged.push(item);
    }

    for (const item of localRows) {
        const key = dedupeKey(item.company || '', item.title || '');
        if (key && seen.has(key)) continue;
        merged.push(item);
    }

    return { jobOpenings: merged, bhimsBaseUrl: bhims.base_url };
}
