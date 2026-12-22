import { getMergedJobOpenings } from './bhims';
import { AuthUser, Env } from './types';

export interface ResolvedPage {
    component: string;
    props: Record<string, unknown>;
    url: string;
    status?: number;
    redirect?: string;
}

export async function getSiteContentsMap(db: D1Database): Promise<Record<string, string>> {
    try {
        const { results } = await db.prepare('SELECT key, value FROM site_contents').all<{
            key: string;
            value: string | null;
        }>();
        const map: Record<string, string> = {};
        for (const row of results || []) {
            if (row.key && row.value !== null) {
                map[row.key] = row.value;
            }
        }
        return map;
    } catch {
        return {};
    }
}

async function getSharedProps(env: Env, user: AuthUser | null) {
    const [extOpps, jobsResult] = await Promise.all([
        env.DB.prepare('SELECT * FROM external_opportunities ORDER BY id ASC')
            .all()
            .then((r) => r.results || [])
            .catch(() => []),
        getMergedJobOpenings(env).catch(() => ({ jobOpenings: [], bhimsBaseUrl: null })),
    ]);

    return {
        auth: { user },
        extOpps,
        jobOpenings: jobsResult.jobOpenings,
        _bhimsBaseUrl: jobsResult.bhimsBaseUrl,
    };
}

function parseExpertise(raw: unknown): string[] {
    if (Array.isArray(raw)) return raw.map(String);
    if (typeof raw !== 'string' || !raw.trim()) return [];
    try {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed.map(String);
    } catch {
        // fall back to comma-separated string
    }
    return raw
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
}

const STATIC_ROUTES: Record<string, string> = {
    '/events/Bennovate': 'Bennovate',
    '/events/Bennovate/about': 'Bennovate/About',
    '/events/Bennovate/programme': 'Bennovate/Programme',
    '/events/Bennovate/agenda': 'Bennovate/Programme',
    '/events/Bennovate/leadership': 'Bennovate/Leadership',
    '/events/Bennovate/partners': 'Bennovate/Partners',
    '/events/Bennovate/attend': 'Bennovate/Attend',
    '/events/Bennovate/legacy': 'Bennovate/Legacy',
    '/sie': 'Sie',
    '/aettl': 'Aettl',
    '/cci': 'Cci',
    '/cse': 'Cse',
    '/bse': 'Bse',
    '/bhf/about': 'About',
    '/bhf/governance': 'Governance',
    '/bhf/directors-message': 'ChancellorMessage',
    '/bhf/director-message': 'ChancellorMessage',
    '/bhf/chancellor-message': 'ChancellorMessage',
    '/bhf/director-inspiration': 'ChancellorMessage',
    '/bhf/hum-club': 'HumClub',
    '/bhf/service-providers': 'ServiceProviders',
    '/bhf/external-mentors': 'ExternalMentors',
    '/bhf/resource-centre': 'ResourceCentre',
    '/programs/pre-incubation': 'PreIncubation',
    '/programs/incubation': 'Incubation',
    '/programs/accelerator': 'Accelerator',
    '/programs/spacetech': 'SpaceTech',
};

export const REDIRECT_ROUTES: Record<string, string> = {
    '/events/Bennovate/domains': '/events/Bennovate#tracks',
    '/events/Bennovate/participate': '/events/Bennovate/attend',
    '/events/bennovate': '/events/Bennovate',
    '/events/Benovate': '/events/Bennovate',
    '/events/benovate': '/events/Bennovate',
    '/bhf/ecell': '/bhf/hum-club',
    '/external-mentors': '/bhf/external-mentors',
};

export async function resolvePageData(
    env: Env,
    user: AuthUser | null,
    rawPath: string
): Promise<ResolvedPage> {
    const cleanPath = rawPath.split('?')[0].split('#')[0] || '/';
    const normalizedPath = cleanPath.length > 1 ? cleanPath.replace(/\/+$/, '') : cleanPath;

    if (REDIRECT_ROUTES[normalizedPath]) {
        return {
            component: 'Redirect',
            props: {},
            url: normalizedPath,
            redirect: REDIRECT_ROUTES[normalizedPath],
        };
    }

    const shared = await getSharedProps(env, user);
    const { _bhimsBaseUrl, ...baseShared } = shared;

    if (normalizedPath === '/login') {
        if (user?.is_admin) {
            return { component: 'Redirect', props: {}, url: normalizedPath, redirect: '/dashboard' };
        }
        return {
            component: 'Auth/Login',
            props: { ...baseShared, canResetPassword: false },
            url: normalizedPath,
        };
    }

    if (normalizedPath === '/dashboard') {
        if (!user || !user.is_admin) {
            return { component: 'Redirect', props: {}, url: normalizedPath, status: 401, redirect: '/login' };
        }
        const [startups, events, news, fundingOpps, extOpps, jobOpenings, mentors, partners, siteContents] =
            await Promise.all([
                env.DB.prepare('SELECT * FROM startups ORDER BY id DESC').all().then((r) => r.results || []),
                env.DB.prepare('SELECT * FROM events ORDER BY date ASC').all().then((r) => r.results || []),
                env.DB.prepare('SELECT * FROM news ORDER BY date DESC').all().then((r) => r.results || []),
                env.DB.prepare('SELECT * FROM funding_opportunities ORDER BY id DESC').all().then((r) => r.results || []),
                env.DB.prepare('SELECT * FROM external_opportunities ORDER BY id DESC').all().then((r) => r.results || []),
                env.DB.prepare('SELECT * FROM job_openings ORDER BY id DESC').all().then((r) => r.results || []),
                env.DB.prepare('SELECT * FROM mentors ORDER BY "order" ASC, id ASC')
                    .all()
                    .then((r) =>
                        (r.results || []).map((m: any) => ({ ...m, expertise: parseExpertise(m.expertise) }))
                    ),
                env.DB.prepare('SELECT * FROM partners ORDER BY "order" ASC, id ASC').all().then((r) => r.results || []),
                env.DB.prepare('SELECT * FROM site_contents ORDER BY page, "group"').all().then((r) => r.results || []),
            ]);

        return {
            component: 'Dashboard',
            props: {
                ...baseShared,
                startups,
                events: events.map((e: any) => ({ ...e, is_completed: Boolean(e.is_completed) })),
                news,
                fundingOpps,
                extOpps,
                jobOpenings,
                mentors,
                partners,
                siteContents,
            },
            url: normalizedPath,
        };
    }

    if (normalizedPath === '/profile') {
        if (!user || !user.is_admin) {
            return { component: 'Redirect', props: {}, url: normalizedPath, status: 401, redirect: '/login' };
        }
        return {
            component: 'Profile/Edit',
            props: { ...baseShared, mustVerifyEmail: false },
            url: normalizedPath,
        };
    }

    const siteContents = await getSiteContentsMap(env.DB);

    if (normalizedPath === '/') {
        return {
            component: 'Welcome',
            props: {
                ...baseShared,
                canLogin: true,
                canRegister: false,
                siteContents,
            },
            url: normalizedPath,
        };
    }

    if (normalizedPath === '/portfolio') {
        const rows = await env.DB.prepare(
            `SELECT id, name, logo, description, founders, sector, stage, funding_stage, website, linkedin, twitter, email
             FROM startups
             ORDER BY CASE WHEN logo IS NOT NULL AND logo != '' THEN 0 ELSE 1 END, id DESC`
        ).all<Record<string, any>>();
        const startups = (rows.results || []).map((s) => ({
            id: s.id,
            name: s.name,
            logo: s.logo,
            description: s.description,
            founders: s.founders,
            sector: s.sector,
            stage: s.stage,
            fundingStage: s.funding_stage,
            website: s.website,
            linkedin: s.linkedin,
            twitter: s.twitter,
            email: s.email,
        }));
        return {
            component: 'Portfolio',
            props: { ...baseShared, startups, siteContents },
            url: normalizedPath,
        };
    }

    if (normalizedPath === '/opportunities') {
        const fundingOpps = await env.DB.prepare('SELECT * FROM funding_opportunities')
            .all()
            .then((r) => r.results || []);
        return {
            component: 'Opportunities',
            props: { ...baseShared, fundingOpps, siteContents },
            url: normalizedPath,
        };
    }

    if (normalizedPath === '/opportunities/internal') {
        const fundingOpps = await env.DB.prepare('SELECT * FROM funding_opportunities')
            .all()
            .then((r) => r.results || []);
        return {
            component: 'InternalOpportunities',
            props: { ...baseShared, fundingOpps, siteContents },
            url: normalizedPath,
        };
    }

    if (normalizedPath === '/opportunities/external') {
        return {
            component: 'ExternalOpportunities',
            props: { ...baseShared, siteContents },
            url: normalizedPath,
        };
    }

    if (normalizedPath === '/opportunities/internships') {
        return {
            component: 'Internships',
            props: { ...baseShared, bhimsBaseUrl: _bhimsBaseUrl, siteContents },
            url: normalizedPath,
        };
    }

    if (normalizedPath === '/events') {
        const rows = await env.DB.prepare(
            'SELECT id, title, description, date, time, location, banner, reg_link, is_completed FROM events ORDER BY date ASC'
        ).all<Record<string, any>>();
        const events = (rows.results || []).map((e) => ({
            id: e.id,
            title: e.title,
            description: e.description,
            date: e.date,
            time: e.time,
            location: e.location,
            banner: e.banner,
            regLink: e.reg_link,
            isCompleted: Boolean(e.is_completed),
        }));
        return {
            component: 'Events',
            props: { ...baseShared, events, siteContents },
            url: normalizedPath,
        };
    }

    if (normalizedPath.startsWith('/events/Bennovate/programme/session/')) {
        const slug = decodeURIComponent(normalizedPath.slice('/events/Bennovate/programme/session/'.length));
        return {
            component: 'Bennovate/SessionDetail',
            props: { ...baseShared, slug, siteContents },
            url: normalizedPath,
        };
    }

    if (normalizedPath === '/news') {
        const news = await env.DB.prepare('SELECT * FROM news ORDER BY date DESC')
            .all()
            .then((r) => r.results || []);
        return {
            component: 'News',
            props: { ...baseShared, news, siteContents },
            url: normalizedPath,
        };
    }

    if (normalizedPath === '/bhf/mentors') {
        const rows = await env.DB.prepare('SELECT * FROM mentors ORDER BY "order" ASC, id ASC').all<Record<string, any>>();
        const mentors = (rows.results || []).map((m) => ({
            ...m,
            expertise: parseExpertise(m.expertise),
        }));
        return {
            component: 'Mentors',
            props: { ...baseShared, mentors, siteContents },
            url: normalizedPath,
        };
    }

    if (normalizedPath === '/bhf/partners') {
        const partners = await env.DB.prepare('SELECT * FROM partners ORDER BY "order" ASC, id ASC')
            .all()
            .then((r) => r.results || []);
        return {
            component: 'Partners',
            props: { ...baseShared, partners, siteContents },
            url: normalizedPath,
        };
    }

    if (STATIC_ROUTES[normalizedPath]) {
        return {
            component: STATIC_ROUTES[normalizedPath],
            props: { ...baseShared, siteContents },
            url: normalizedPath,
        };
    }

    return {
        component: 'Welcome',
        props: {
            ...baseShared,
            canLogin: true,
            canRegister: false,
            siteContents,
        },
        url: normalizedPath,
        status: 404,
    };
}
