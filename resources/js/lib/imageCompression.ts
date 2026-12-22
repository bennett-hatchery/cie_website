const MAX_BYTES = 1_400_000; // ~1.34 MiB target (safely under 1.5 MiB D1 limit)

/**
 * Compresses raster images (JPEG/PNG/WebP) in-browser when larger than 1.34 MiB
 * so CMS uploads fit cleanly inside Cloudflare D1 storage.
 */
export async function prepareImageForD1Upload(file: File): Promise<File> {
    if (file.size <= MAX_BYTES) {
        return file;
    }

    const type = (file.type || '').toLowerCase();
    if (type === 'image/svg+xml' || type === 'image/gif' || file.name.toLowerCase().endsWith('.svg')) {
        throw new Error('SVG and GIF files must be under 1.5 MB for D1 storage.');
    }

    const bitmap = await createImageBitmap(file);
    let width = bitmap.width;
    let height = bitmap.height;

    const maxDim = 1920;
    if (width > maxDim || height > maxDim) {
        const scale = Math.min(maxDim / width, maxDim / height);
        width = Math.round(width * scale);
        height = Math.round(height * scale);
    }

    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    if (!ctx) {
        bitmap.close();
        throw new Error('Canvas 2D context is unavailable to compress image.');
    }

    for (const scaleFactor of [1, 0.8, 0.6]) {
        const w = Math.max(1, Math.round(width * scaleFactor));
        const h = Math.max(1, Math.round(height * scaleFactor));
        canvas.width = w;
        canvas.height = h;
        ctx.clearRect(0, 0, w, h);
        ctx.drawImage(bitmap, 0, 0, w, h);

        for (const quality of [0.85, 0.72, 0.58]) {
            const blob = await new Promise<Blob | null>((resolve) =>
                canvas.toBlob(resolve, 'image/webp', quality)
            );
            if (blob && blob.size <= MAX_BYTES) {
                bitmap.close();
                const baseName = file.name.replace(/\.[^.]+$/, '') || 'upload';
                return new File([blob], `${baseName}.webp`, { type: 'image/webp' });
            }
        }
    }

    bitmap.close();
    throw new Error('Could not compress image under 1.5 MB. Please resize it before uploading.');
}
