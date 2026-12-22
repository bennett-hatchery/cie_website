import {
    buildLogoutCookie,
    buildSessionCookie,
    ensureBootstrapAdmin,
    getSessionSecret,
    hashPassword,
    signSessionToken,
    verifyPassword,
} from './auth';
import { readBody, requireAdmin } from './crudHelpers';
import { HandlerContext } from './types';
import { isValidEmail, requireString, validationError } from './validation';

export async function handleLogin({ request, env }: HandlerContext): Promise<Response> {
    const secret = getSessionSecret(env, request.url);
    if (!secret) {
        return Response.json(
            {
                message: 'Server configuration error: SESSION_SECRET is not configured.',
                errors: { email: ['Server authentication is not configured yet (missing SESSION_SECRET).'] },
            },
            { status: 500 }
        );
    }

    await ensureBootstrapAdmin(env);

    const body = await readBody(request);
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

    const user = await env.DB.prepare(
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
    const cookie = buildSessionCookie(token, request.url, remember);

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
}

export function handleLogout({ request }: HandlerContext): Response {
    return Response.json(
        { success: true, redirect: '/' },
        {
            status: 200,
            headers: {
                'Set-Cookie': buildLogoutCookie(request.url),
                'Cache-Control': 'no-store',
            },
        }
    );
}

export async function handleProfileUpdate({ request, env, user }: HandlerContext): Promise<Response> {
    const admin = requireAdmin(user);
    if (admin instanceof Response) return admin;

    const body = await readBody(request);
    const nameRes = requireString(body.name, 'name', 255);
    const emailRaw = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
    const errors: Record<string, string[]> = {};

    if (nameRes.error) errors.name = [nameRes.error];
    if (!emailRaw || !isValidEmail(emailRaw) || emailRaw.length > 255) {
        errors.email = ['Please provide a valid email address.'];
    }
    if (Object.keys(errors).length > 0) return validationError(errors);

    const dup = await env.DB.prepare('SELECT id FROM users WHERE lower(email) = ? AND id != ?')
        .bind(emailRaw, admin.id)
        .first<{ id: number }>();
    if (dup) {
        return validationError({ email: ['The email has already been taken.'] });
    }

    await env.DB.prepare(`UPDATE users SET name = ?, email = ?, updated_at = datetime('now') WHERE id = ?`)
        .bind(nameRes.value, emailRaw, admin.id)
        .run();

    return Response.json({ success: true, message: 'Profile updated successfully.' });
}

export async function handleProfileDelete({ request, env, user }: HandlerContext): Promise<Response> {
    const admin = requireAdmin(user);
    if (admin instanceof Response) return admin;

    const body = await readBody(request);
    const password = typeof body.password === 'string' ? body.password : '';
    if (!password) {
        return validationError({ password: ['The password field is required.'] });
    }

    const row = await env.DB.prepare('SELECT password FROM users WHERE id = ?')
        .bind(admin.id)
        .first<{ password: string }>();
    if (!row || !(await verifyPassword(password, row.password))) {
        return validationError({ password: ['The provided password is incorrect.'] });
    }

    await env.DB.prepare('DELETE FROM users WHERE id = ?').bind(admin.id).run();

    return Response.json(
        { success: true, redirect: '/' },
        { headers: { 'Set-Cookie': buildLogoutCookie(request.url) } }
    );
}

export async function handlePasswordUpdate({ request, env, user }: HandlerContext): Promise<Response> {
    const admin = requireAdmin(user);
    if (admin instanceof Response) return admin;

    const body = await readBody(request);
    const currentPassword = typeof body.current_password === 'string' ? body.current_password : '';
    const newPassword = typeof body.password === 'string' ? body.password : '';
    const confirmPassword = typeof body.password_confirmation === 'string' ? body.password_confirmation : '';

    const errors: Record<string, string[]> = {};
    if (!currentPassword) errors.current_password = ['The current password field is required.'];
    if (!newPassword || newPassword.length < 8) {
        errors.password = ['The password must be at least 8 characters.'];
    } else if (newPassword !== confirmPassword) {
        errors.password = ['The password confirmation does not match.'];
    }
    if (Object.keys(errors).length > 0) return validationError(errors);

    const row = await env.DB.prepare('SELECT password FROM users WHERE id = ?')
        .bind(admin.id)
        .first<{ password: string }>();
    if (!row || !(await verifyPassword(currentPassword, row.password))) {
        return validationError({ current_password: ['The current password is incorrect.'] });
    }

    const hashed = await hashPassword(newPassword);
    await env.DB.prepare(`UPDATE users SET password = ?, updated_at = datetime('now') WHERE id = ?`)
        .bind(hashed, admin.id)
        .run();

    return Response.json({ success: true, message: 'Password updated successfully.' });
}
