import { readBody, requireAdmin } from './crudHelpers';
import { Env, HandlerContext } from './types';
import { sanitizeSvgContent } from './validation';

const MAX_UPLOAD_BYTES = 1_572_864; // 1.5 MiB cap for Cloudflare D1 storage
const ALLOWED_MIME_TYPES = new Map<string, string>([
    ['image/jpeg', 'jpg'],
    ['image/jpg', 'jpg'],
    ['image/png', 'png'],
    ['image/gif', 'gif'],
    ['image/webp', 'webp'],
    ['image/avif', 'avif'],
    ['image/svg+xml', 'svg'],
]);
const ALLOWED_EXTENSIONS = new Set(['jpeg', 'jpg', 'png', 'gif', 'webp', 'avif', 'svg']);

export async function handleMediaUpload({ request, env, user }: HandlerContext): Promise<Response> {
    const admin = requireAdmin(user);
    if (admin instanceof Response) return admin;

    let formData: FormData;
    try {
        formData = await request.formData();
    } catch {
        return Response.json({ error: 'Invalid multipart upload request.' }, { status: 400 });
    }

    const candidate =
        formData.get('file') || formData.get('image') || formData.get('logo') || formData.get('banner');
    if (!candidate || typeof candidate === 'string') {
        return Response.json({ error: 'No image file uploaded.' }, { status: 400 });
    }

    const file = candidate as File;
    const extFromName = (file.name.split('.').pop() || '').toLowerCase();
    const mimeType = (file.type || '').toLowerCase();
    const ext = ALLOWED_EXTENSIONS.has(extFromName) ? extFromName : ALLOWED_MIME_TYPES.get(mimeType) || '';

    if (!ext || (!ALLOWED_MIME_TYPES.has(mimeType) && !ALLOWED_EXTENSIONS.has(extFromName))) {
        return Response.json(
            { error: 'Unsupported image format. Allowed: jpeg, png, jpg, gif, svg, webp, avif.' },
            { status: 422 }
        );
    }

    let bytes = new Uint8Array(await file.arrayBuffer());
    if (ext === 'svg' || mimeType === 'image/svg+xml') {
        const sanitized = sanitizeSvgContent(new TextDecoder().decode(bytes));
        bytes = new TextEncoder().encode(sanitized);
    }

    if (bytes.byteLength === 0) {
        return Response.json({ error: 'Uploaded file is empty.' }, { status: 422 });
    }
    if (bytes.byteLength > MAX_UPLOAD_BYTES) {
        return Response.json(
            {
                error: `Image size (${(bytes.byteLength / 1024 / 1024).toFixed(2)} MiB) exceeds the 1.5 MiB D1 limit. Please compress or resize the image.`,
            },
            { status: 422 }
        );
    }

    const resolvedContentType =
        mimeType && ALLOWED_MIME_TYPES.has(mimeType)
            ? mimeType
            : ext === 'svg'
              ? 'image/svg+xml'
              : ext === 'jpg'
                ? 'image/jpeg'
                : `image/${ext}`;

    const randomPart = crypto.randomUUID().replace(/-/g, '').slice(0, 10);
    const filename = `${Date.now()}_${randomPart}.${ext}`;

    await env.DB.prepare(
        'INSERT INTO media_assets (filename, content_type, size_bytes, data) VALUES (?, ?, ?, ?)'
    )
        .bind(filename, resolvedContentType, bytes.byteLength, bytes)
        .run();

    return Response.json({
        success: true,
        url: `/uploads/${filename}`,
        filename,
        message: 'Picture uploaded successfully.',
    });
}

export async function handleMediaDelete({ request, env, user }: HandlerContext): Promise<Response> {
    const admin = requireAdmin(user);
    if (admin instanceof Response) return admin;

    const body = await readBody(request);
    const url = typeof body.url === 'string' ? body.url.trim() : '';

    if (!url || !url.includes('/uploads/')) {
        return Response.json({ success: false, message: 'File not found or cannot be removed.' }, { status: 404 });
    }

    const after = url.split('/uploads/')[1] || '';
    const filename = after.replace(/^[/\\]+/, '').split(/[?#]/)[0];
    if (!filename || filename.includes('..') || filename.includes('/')) {
        return Response.json({ success: false, message: 'Invalid file reference.' }, { status: 403 });
    }

    const result = await env.DB.prepare('DELETE FROM media_assets WHERE filename = ?')
        .bind(filename)
        .run();

    if ((result.meta?.changes ?? 0) > 0) {
        return Response.json({ success: true, message: 'Picture removed successfully.' });
    }

    return Response.json({ success: false, message: 'File not found or cannot be removed.' }, { status: 404 });
}

export async function handleServeUpload(
    request: Request,
    env: Env,
    filename: string
): Promise<Response> {
    if (!filename || filename.includes('..') || filename.includes('/')) {
        return new Response('Not Found', { status: 404 });
    }

    const asset = await env.DB.prepare(
        'SELECT content_type, data FROM media_assets WHERE filename = ?'
    )
        .bind(filename)
        .first<{ content_type: string; data: ArrayBuffer | number[] }>();

    if (!asset) {
        return env.ASSETS.fetch(request);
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
}
