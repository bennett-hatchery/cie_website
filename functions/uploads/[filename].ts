import { Env, PagesContextData } from '../lib/types';

export const onRequestGet: PagesFunction<Env, 'filename', PagesContextData> = async (context) => {
    const raw = context.params.filename;
    const filename = Array.isArray(raw) ? raw[0] : raw;
    if (!filename || filename.includes('..') || filename.includes('/')) {
        return new Response('Not Found', { status: 404 });
    }

    const asset = await context.env.DB.prepare(
        'SELECT content_type, data FROM media_assets WHERE filename = ?'
    )
        .bind(filename)
        .first<{ content_type: string; data: ArrayBuffer | number[] }>();

    if (!asset) {
        return context.next();
    }

    const body =
        asset.data instanceof ArrayBuffer
            ? asset.data
            : new Uint8Array(asset.data as number[]).buffer;

    const headers: Record<string, string> = {
        'Content-Type': asset.content_type || 'application/octet-stream',
        'Cache-Control': 'public, max-age=31536000, immutable',
        'X-Content-Type-Options': 'nosniff',
    };

    if (asset.content_type === 'image/svg+xml') {
        headers['Content-Security-Policy'] = "default-src 'none'; style-src 'unsafe-inline'";
    }

    return new Response(body, { status: 200, headers });
};
