const NAMED_ROUTES: Record<string, string> = {
    home: '/',
    login: '/login',
    logout: '/logout',
    register: '/register',
    dashboard: '/dashboard',
    'profile.edit': '/profile',
    'profile.update': '/profile',
    'profile.destroy': '/profile',
    'password.update': '/password',
    'password.confirm': '/confirm-password',
    'password.email': '/forgot-password',
    'password.request': '/forgot-password',
    'password.store': '/reset-password',
    'verification.send': '/email/verification-notification',
    portfolio: '/portfolio',
    opportunities: '/opportunities',
    'opportunities.internal': '/opportunities/internal',
    'opportunities.external': '/opportunities/external',
    'opportunities.internships': '/opportunities/internships',
    events: '/events',
    'events.bennovate': '/events/Bennovate',
    'events.bennovate.about': '/events/Bennovate/about',
    'events.bennovate.programme': '/events/Bennovate/programme',
    'events.bennovate.agenda': '/events/Bennovate/agenda',
    'events.bennovate.leadership': '/events/Bennovate/leadership',
    'events.bennovate.partners': '/events/Bennovate/partners',
    'events.bennovate.attend': '/events/Bennovate/attend',
    'events.bennovate.legacy': '/events/Bennovate/legacy',
    news: '/news',
    sie: '/sie',
    aettl: '/aettl',
    cci: '/cci',
    cse: '/cse',
    bse: '/bse',
    'bhf.about': '/bhf/about',
    'bhf.governance': '/bhf/governance',
    'bhf.directors-message': '/bhf/directors-message',
    'bhf.director-message': '/bhf/director-message',
    'bhf.chancellor-message': '/bhf/chancellor-message',
    'bhf.director-inspiration': '/bhf/director-inspiration',
    'bhf.hum-club': '/bhf/hum-club',
    'bhf.ecell': '/bhf/hum-club',
    'bhf.service-providers': '/bhf/service-providers',
    'bhf.mentors': '/bhf/mentors',
    'bhf.external-mentors': '/bhf/external-mentors',
    'bhf.partners': '/bhf/partners',
    'bhf.resource-centre': '/bhf/resource-centre',
    'programs.pre-incubation': '/programs/pre-incubation',
    'programs.incubation': '/programs/incubation',
    'programs.accelerator': '/programs/accelerator',
    'programs.spacetech': '/programs/spacetech',
    'site-contents.update': '/site-contents',
    'media.upload': '/media/upload',
    'media.delete': '/media/delete',
};

export interface RouteHelper {
    (name: string, params?: Record<string, string | number>): string;
    (): { current: (namePattern?: string) => boolean };
}

export const route: RouteHelper = ((
    name?: string,
    params?: Record<string, string | number>
): any => {
    if (!name) {
        return {
            current: (pattern?: string) => {
                if (!pattern) return false;
                const currentPath = typeof window !== 'undefined' ? window.location.pathname : '/';
                const target = NAMED_ROUTES[pattern];
                if (target) {
                    return currentPath === target;
                }
                if (pattern.endsWith('*')) {
                    const prefix = pattern.slice(0, -1);
                    return Object.entries(NAMED_ROUTES).some(
                        ([k, p]) => k.startsWith(prefix) && currentPath.startsWith(p)
                    );
                }
                return false;
            },
        };
    }

    let path = NAMED_ROUTES[name] || `/${name.replace(/\./g, '/')}`;
    if (params) {
        for (const [key, val] of Object.entries(params)) {
            path = path.replace(`:${key}`, encodeURIComponent(String(val)));
        }
    }
    return path;
}) as RouteHelper;
