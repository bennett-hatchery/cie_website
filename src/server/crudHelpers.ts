import { AuthUser } from './types';

export function requireAdmin(user: AuthUser | null): AuthUser | Response {
    if (!user) {
        return Response.json({ message: 'Unauthenticated.' }, { status: 401 });
    }
    if (!user.is_admin) {
        return Response.json({ message: 'Forbidden. Admin access required.' }, { status: 403 });
    }
    return user;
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

export function okSuccess(message: string, extra: Record<string, unknown> = {}) {
    return Response.json({ success: true, message, ...extra });
}
