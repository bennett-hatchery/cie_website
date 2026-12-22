import { AuthUser, Env, PagesContextData } from './types';

export function requireAdmin(data: PagesContextData): AuthUser | Response {
    if (!data.user) {
        return Response.json({ message: 'Unauthenticated.' }, { status: 401 });
    }
    if (!data.user.is_admin) {
        return Response.json({ message: 'Forbidden. Admin access required.' }, { status: 403 });
    }
    return data.user;
}

export async function readBody(request: Request): Promise<Record<string, any>> {
    const contentType = request.headers.get('Content-Type') || '';
    if (contentType.includes('application/json')) {
        try {
            const parsed = await request.json();
            return typeof parsed === 'object' && parsed ? (parsed as Record<string, any>) : {};
        } catch {
            return {};
        }
    }
    if (contentType.includes('multipart/form-data') || contentType.includes('application/x-www-form-urlencoded')) {
        const form = await request.formData();
        const obj: Record<string, any> = {};
        form.forEach((v, k) => {
            obj[k] = v;
        });
        return obj;
    }
    return {};
}

export function parseIdParam(param: string | string[] | undefined): number | null {
    const raw = Array.isArray(param) ? param[0] : param;
    if (!raw) return null;
    const id = Number(raw);
    return Number.isInteger(id) && id > 0 ? id : null;
}

export function okSuccess(message: string, extra: Record<string, unknown> = {}) {
    return Response.json({ success: true, message, ...extra });
}
