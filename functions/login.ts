import {
    buildSessionCookie,
    ensureBootstrapAdmin,
    getSessionSecret,
    signSessionToken,
    verifyPassword,
} from './lib/auth';
import { readBody } from './lib/crudHelpers';
import { Env, PagesContextData } from './lib/types';
import { isValidEmail, validationError } from './lib/validation';

export const onRequestPost: PagesFunction<Env, any, PagesContextData> = async (context) => {
    const secret = getSessionSecret(context.env, context.request.url);
    if (!secret) {
        return Response.json(
            {
                message: 'Server configuration error: SESSION_SECRET is not configured.',
                errors: { email: ['Server authentication is not configured yet (missing SESSION_SECRET).'] },
            },
            { status: 500 }
        );
    }

    await ensureBootstrapAdmin(context.env);

    const body = await readBody(context.request);
    const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
    const password = typeof body.password === 'string' ? body.password : '';
    const remember = Boolean(body.remember);

    const errors: Record<string, string[]> = {};
    if (!email || !isValidEmail(email)) {
        errors.email = ['Please provide a valid email address.'];
    }
    if (!password) {
        errors.password = ['The password field is required.'];
    }
    if (Object.keys(errors).length > 0) {
        return validationError(errors);
    }

    const user = await context.env.DB.prepare(
        'SELECT id, name, email, password, is_admin, email_verified_at FROM users WHERE lower(email) = ?'
    )
        .bind(email)
        .first<{
            id: number;
            name: string;
            email: string;
            password: string;
            is_admin: number;
            email_verified_at: string | null;
        }>();

    if (!user || !(await verifyPassword(password, user.password))) {
        return validationError({
            email: ['These credentials do not match our records.'],
        });
    }

    if (!user.is_admin) {
        return validationError({
            email: ['This account does not have administrator permissions.'],
        });
    }

    const token = await signSessionToken(user.id, secret, remember);
    const cookie = buildSessionCookie(token, context.request.url, remember);

    return Response.json(
        {
            success: true,
            redirect: '/dashboard',
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                is_admin: true,
                email_verified_at: user.email_verified_at,
            },
        },
        {
            status: 200,
            headers: {
                'Set-Cookie': cookie,
                'Cache-Control': 'no-store',
            },
        }
    );
};
