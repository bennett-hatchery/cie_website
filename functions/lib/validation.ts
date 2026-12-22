export function validationError(errors: Record<string, string[]>, message = 'Validation failed.') {
    return Response.json({ message, errors }, { status: 422 });
}

export function requireString(
    val: unknown,
    field: string,
    maxLen = 255
): { value: string; error?: string } {
    if (typeof val !== 'string' || val.trim().length === 0) {
        return { value: '', error: `The ${field} field is required.` };
    }
    const trimmed = val.trim();
    if (trimmed.length > maxLen) {
        return { value: '', error: `The ${field} must not exceed ${maxLen} characters.` };
    }
    return { value: trimmed };
}

export function optionalString(val: unknown, maxLen = 2048): string | null {
    if (typeof val !== 'string') return null;
    const trimmed = val.trim();
    if (!trimmed) return null;
    return trimmed.slice(0, maxLen);
}

export function optionalUrl(val: unknown, field: string): { value: string | null; error?: string } {
    if (val === null || val === undefined) return { value: null };
    if (typeof val !== 'string') return { value: null, error: `The ${field} must be a valid URL.` };
    const trimmed = val.trim();
    if (!trimmed) return { value: null };
    if (trimmed.startsWith('/')) return { value: trimmed };
    try {
        const parsed = new URL(trimmed);
        if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
            return { value: null, error: `The ${field} must be an http or https URL.` };
        }
        return { value: trimmed };
    } catch {
        return { value: null, error: `The ${field} format is invalid.` };
    }
}

export function isValidEmail(val: string): boolean {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
}

export function sanitizeSvgContent(svg: string): string {
    return svg
        .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '')
        .replace(/\bon[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, '')
        .replace(/href\s*=\s*(["'])\s*javascript:[^"']*?\1/gi, 'href=$1#$1');
}

export const ALLOWED_SITE_CONTENT_KEYS = new Set<string>([
    'welcome.hero.badge',
    'welcome.hero.title',
    'welcome.hero.subtitle',
    'welcome.hero.banner',
    'about.banner.badge',
    'about.banner.title',
    'about.banner.subtitle',
    'about.banner.image',
    'mentors.banner.badge',
    'mentors.banner.title',
    'mentors.banner.subtitle',
    'mentors.banner.image',
    'external_mentors.banner.badge',
    'external_mentors.banner.title',
    'external_mentors.banner.subtitle',
    'external_mentors.banner.image',
    'service_providers.banner.title',
    'service_providers.banner.subtitle',
    'service_providers.banner.image',
    'partners.banner.badge',
    'partners.banner.title',
    'partners.banner.subtitle',
    'partners.banner.image',
    'portfolio.banner.badge',
    'portfolio.banner.title',
    'portfolio.banner.subtitle',
    'portfolio.banner.image',
    'events.banner.badge',
    'events.banner.title',
    'events.banner.subtitle',
    'events.banner.image',
    'news.banner.badge',
    'news.banner.title',
    'news.banner.subtitle',
    'news.banner.image',
    'sie.banner.title',
    'sie.banner.image',
    'cci.banner.title',
    'cci.banner.image',
    'cse.banner.title',
    'cse.banner.image',
    'aettl.banner.title',
    'aettl.banner.image',
    'hum_club.banner.badge',
    'hum_club.banner.title',
    'hum_club.banner.subtitle',
    'hum_club.banner.image',
    'internal_opportunities.banner.subtitle',
    'internal_opportunities.banner.image',
    'external_opportunities.banner.subtitle',
    'external_opportunities.banner.image',
    'internships.banner.subtitle',
    'internships.banner.image',
]);
