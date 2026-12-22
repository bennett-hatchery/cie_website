import { readBody, requireAdmin } from '../lib/crudHelpers';
import { Env, PagesContextData } from '../lib/types';

export const onRequestPost: PagesFunction<Env, any, PagesContextData> = async (context) => {
    const admin = requireAdmin(context.data);
    if (admin instanceof Response) return admin;

    const body = await readBody(context.request);
    const url = typeof body.url === 'string' ? body.url.trim() : '';

    if (!url || !url.includes('/uploads/')) {
        return Response.json({ success: false, message: 'File not found or cannot be removed.' }, { status: 404 });
    }

    const after = url.split('/uploads/')[1] || '';
    const filename = after.replace(/^[/\\]+/, '').split(/[?#]/)[0];
    if (!filename || filename.includes('..') || filename.includes('/')) {
        return Response.json({ success: false, message: 'Invalid file reference.' }, { status: 403 });
    }

    const result = await context.env.DB.prepare('DELETE FROM media_assets WHERE filename = ?')
        .bind(filename)
        .run();

    if ((result.meta?.changes ?? 0) > 0) {
        return Response.json({ success: true, message: 'Picture removed successfully.' });
    }

    return Response.json({ success: false, message: 'File not found or cannot be removed.' }, { status: 404 });
};
