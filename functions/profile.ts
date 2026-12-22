import { buildLogoutCookie, verifyPassword } from './lib/auth';
import { readBody, requireAdmin } from './lib/crudHelpers';
import { Env, PagesContextData } from './lib/types';
import { isValidEmail, requireString, validationError } from './lib/validation';

export const onRequestPatch: PagesFunction<Env, any, PagesContextData> = async (context) => {
    const admin = requireAdmin(context.data);
    if (admin instanceof Response) return admin;

    const body = await readBody(context.request);
    const nameRes = requireString(body.name, 'name', 255);
    const emailRaw = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
    const errors: Record<string, string[]> = {};

    if (nameRes.error) errors.name = [nameRes.error];
    if (!emailRaw || !isValidEmail(emailRaw) || emailRaw.length > 255) {
        errors.email = ['Please provide a valid email address.'];
    }

    if (Object.keys(errors).length > 0) return validationError(errors);

    const dup = await context.env.DB.prepare('SELECT id FROM users WHERE lower(email) = ? AND id != ?')
        .bind(emailRaw, admin.id)
        .first<{ id: number }>();
    if (dup) {
        return validationError({ email: ['The email has already been taken.'] });
    }

    await context.env.DB.prepare(
        `UPDATE users SET name = ?, email = ?, updated_at = datetime('now') WHERE id = ?`
    )
        .bind(nameRes.value, emailRaw, admin.id)
        .run();

    return Response.json({ success: true, message: 'Profile updated successfully.' });
};

export const onRequestDelete: PagesFunction<Env, any, PagesContextData> = async (context) => {
    const admin = requireAdmin(context.data);
    if (admin instanceof Response) return admin;

    const body = await readBody(context.request);
    const password = typeof body.password === 'string' ? body.password : '';
    if (!password) {
        return validationError({ password: ['The password field is required.'] });
    }

    const row = await context.env.DB.prepare('SELECT password FROM users WHERE id = ?')
        .bind(admin.id)
        .first<{ password: string }>();
    if (!row || !(await verifyPassword(password, row.password))) {
        return validationError({ password: ['The provided password is incorrect.'] });
    }

    await context.env.DB.prepare('DELETE FROM users WHERE id = ?').bind(admin.id).run();

    return Response.json(
        { success: true, redirect: '/' },
        {
            headers: {
                'Set-Cookie': buildLogoutCookie(context.request.url),
            },
        }
    );
};
