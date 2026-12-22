<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class SecurityHeaders
{
    /**
     * Handle an incoming request and enforce robust security headers.
     *
     * @param  \Closure(\Illuminate\Http\Request): (\Symfony\Component\HttpFoundation\Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        $response = $next($request);

        // Anti-Framing / Clickjacking Protection (WAPT-02)
        $response->headers->set('X-Frame-Options', 'SAMEORIGIN');

        $csp = $response->headers->get('Content-Security-Policy');
        if ($csp) {
            if (!str_contains($csp, 'frame-ancestors')) {
                $response->headers->set('Content-Security-Policy', rtrim($csp, '; ') . "; frame-ancestors 'self';");
            }
        } else {
            $response->headers->set('Content-Security-Policy', "frame-ancestors 'self';");
        }

        // MIME-type sniffing protection
        $response->headers->set('X-Content-Type-Options', 'nosniff');

        // Referrer policy
        $response->headers->set('Referrer-Policy', 'strict-origin-when-cross-origin');

        // Restrict unnecessary browser features
        $response->headers->set('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');

        // Suppress server technology & version disclosure (WAPT-03)
        $response->headers->remove('X-Powered-By');
        $response->headers->remove('x-powered-by');
        $response->headers->remove('Server');
        if (function_exists('header_remove')) {
            @header_remove('X-Powered-By');
        }

        return $response;
    }
}
