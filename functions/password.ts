import { hashPassword, verifyPassword } from './lib/auth';
import { readBody, requireAdmin } from './lib/crudHelpers';
import { Env, PagesContextData } from './lib/types';
import { validationError } from './lib/validation';

export const onRequestPut: PagesFunction<Env, any, PagesContextData> = async (context) => {
    const admin = requireAdmin(context.data);
    if (admin instanceof Response) return admin;

    const body = await readBody(context.request);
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

    const row = await context.env.DB.prepare('SELECT password FROM users WHERE id = ?')
        .bind(admin.id)
        .first<{ password: string }>();
    if (!row || !(await verifyPassword(currentPassword, row.password))) {
        return validationError({ current_password: ['The current password is incorrect.'] });
    }

    const hashed = await hashPassword(newPassword);
    await context.env.DB.prepare(`UPDATE users SET password = ?, updated_at = datetime('now') WHERE id = ?`)
        .bind(hashed, admin.id)
        .run();

    return Response.json({ success: true, message: 'Password updated successfully.' });
};
