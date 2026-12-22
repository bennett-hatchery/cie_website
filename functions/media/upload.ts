import { requireAdmin } from '../lib/crudHelpers';
import { Env, PagesContextData } from '../lib/types';
import { sanitizeSvgContent } from '../lib/validation';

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

export const onRequestPost: PagesFunction<Env, any, PagesContextData> = async (context) => {
    const admin = requireAdmin(context.data);
    if (admin instanceof Response) return admin;

    let formData: FormData;
    try {
        formData = await context.request.formData();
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

    await context.env.DB.prepare(
        'INSERT INTO media_assets (filename, content_type, size_bytes, data) VALUES (?, ?, ?, ?)'
    )
        .bind(filename, resolvedContentType, bytes.byteLength, bytes)
        .run();

    const url = `/uploads/${filename}`;

    return Response.json({
        success: true,
        url,
        filename,
        message: 'Picture uploaded successfully.',
    });
};
