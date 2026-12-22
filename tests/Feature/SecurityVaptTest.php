<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class SecurityVaptTest extends TestCase
{
    use RefreshDatabase;

    /**
     * WAPT-02: Verify that anti-framing and security headers are present on all responses.
     */
    public function test_anti_framing_and_security_headers_are_present(): void
    {
        $response = $this->get('/');

        $response->assertStatus(200);
        $response->assertHeader('X-Frame-Options', 'SAMEORIGIN');
        $this->assertStringContainsString("frame-ancestors 'self'", $response->headers->get('Content-Security-Policy'));
        $response->assertHeader('X-Content-Type-Options', 'nosniff');
        $response->assertHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    }

    /**
     * WAPT-03: Verify that X-Powered-By header is stripped from HTTP responses.
     */
    public function test_x_powered_by_header_is_not_disclosed(): void
    {
        $response = $this->get('/');

        $response->assertStatus(200);
        $this->assertFalse($response->headers->has('X-Powered-By'));
    }

    /**
     * WAPT-01: Verify that non-admin accounts cannot authenticate via the admin login flow.
     */
    public function test_non_admin_cannot_authenticate_to_admin_portal(): void
    {
        $regularUser = User::factory()->create([
            'is_admin' => false,
            'password' => bcrypt('UserSecret123!'),
        ]);

        $response = $this->post('/login', [
            'email' => $regularUser->email,
            'password' => 'UserSecret123!',
        ]);

        $this->assertGuest();
        $response->assertSessionHasErrors('email');
    }

    /**
     * Verify that valid administrators can authenticate and reach the dashboard.
     */
    public function test_valid_admin_can_authenticate_and_access_dashboard(): void
    {
        $admin = User::factory()->create([
            'is_admin' => true,
            'password' => bcrypt('ValidAdminSecret123!'),
        ]);

        $response = $this->post('/login', [
            'email' => $admin->email,
            'password' => 'ValidAdminSecret123!',
        ]);

        $this->assertAuthenticatedAs($admin);
        $response->assertRedirect('/dashboard');

        $dashboardResponse = $this->actingAs($admin)->get('/dashboard');
        $dashboardResponse->assertStatus(200);
    }

    /**
     * Verify public routes respond with 200 OK and security headers.
     */
    public function test_public_routes_operate_normally(): void
    {
        $routes = [
            '/',
            '/portfolio',
            '/opportunities',
            '/events',
            '/news',
            '/sie',
            '/aettl',
            '/cci',
            '/cse',
            '/bse',
            '/bhf/about',
            '/bhf/governance',
            '/bhf/hum-club',
            '/bhf/mentors',
            '/bhf/partners',
            '/programs/pre-incubation',
            '/programs/incubation',
            '/programs/accelerator',
            '/programs/spacetech',
        ];

        foreach ($routes as $route) {
            $res = $this->get($route);
            $this->assertEquals(200, $res->getStatusCode(), "Failed on route: {$route}");
            $res->assertHeader('X-Frame-Options', 'SAMEORIGIN');
        }
    }
}
