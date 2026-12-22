<?php

namespace App\Traits;

use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\File;

trait SanitizesSvg
{
    /**
     * Sanitize SVG file contents to prevent XSS.
     *
     * @param UploadedFile $file
     * @return void
     */
    protected function sanitizeSvg(UploadedFile $file): void
    {
        if (strtolower($file->getClientOriginalExtension()) === 'svg' || $file->getClientMimeType() === 'image/svg+xml') {
            $path = $file->getRealPath();
            
            if (File::exists($path)) {
                $content = File::get($path);

                // Remove <script> tags and their contents
                $content = preg_replace('/<script\b[^>]*>(.*?)<\/script>/is', '', $content);
                
                // Remove on* event handlers (e.g., onload, onclick, onerror)
                $content = preg_replace('/\bon[a-z]+\s*=\s*(["\'])(?:(?=(\\\\?))\2.)*?\1/i', '', $content);

                // Remove javascript: pseudo-protocol in href or other attributes
                $content = preg_replace('/href\s*=\s*(["\'])\s*javascript:[^"\']*?\1/i', 'href=$1#$1', $content);

                File::put($path, $content);
            }
        }
    }
}
