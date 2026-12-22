<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Str;

use App\Traits\SanitizesSvg;

class MediaController extends Controller
{
    use SanitizesSvg;
    /**
     * Upload an image/file and return the public URL.
     */
    public function upload(Request $request)
    {
        $request->validate([
            'file' => 'nullable|file|mimes:jpeg,png,jpg,gif,svg,webp,avif|max:10240', // max 10MB
            'image' => 'nullable|file|mimes:jpeg,png,jpg,gif,svg,webp,avif|max:10240',
            'logo' => 'nullable|file|mimes:jpeg,png,jpg,gif,svg,webp,avif|max:10240',
            'banner' => 'nullable|file|mimes:jpeg,png,jpg,gif,svg,webp,avif|max:10240',
        ]);

        $file = $request->file('file') ?? $request->file('image') ?? $request->file('logo') ?? $request->file('banner');

        if (!$file) {
            return response()->json(['error' => 'No image file uploaded.'], 400);
        }

        $this->sanitizeSvg($file);

        $uploadDir = public_path('uploads');
        if (!File::exists($uploadDir)) {
            File::makeDirectory($uploadDir, 0755, true);
        }

        $extension = $file->getClientOriginalExtension() ?: 'png';
        $filename = time() . '_' . Str::random(10) . '.' . strtolower($extension);

        $file->move($uploadDir, $filename);

        $url = '/uploads/' . $filename;

        return response()->json([
            'success' => true,
            'url' => $url,
            'filename' => $filename,
            'message' => 'Picture uploaded successfully.',
        ]);
    }

    /**
     * Delete an uploaded image file from server storage.
     */
    public function destroy(Request $request)
    {
        $request->validate([
            'url' => 'required|string',
        ]);

        $url = $request->input('url');

        // Only allow deleting files in public/uploads/
        if (str_contains($url, '/uploads/')) {
            $relativePath = Str::after($url, '/uploads/');
            $filePath = public_path('uploads/' . ltrim($relativePath, '/\\'));

            if (File::exists($filePath)) {
                $realFilePath = realpath($filePath);
                $realUploadsDir = realpath(public_path('uploads'));

                // Verify the resolved absolute path starts with the uploads directory
                if (!$realFilePath || !$realUploadsDir || !str_starts_with($realFilePath, $realUploadsDir . DIRECTORY_SEPARATOR)) {
                    abort(403, 'Unauthorized file deletion attempt detected.');
                }

                File::delete($realFilePath);
                return response()->json(['success' => true, 'message' => 'Picture removed successfully.']);
            }
        }

        return response()->json(['success' => false, 'message' => 'File not found or cannot be removed.'], 404);
    }
}
