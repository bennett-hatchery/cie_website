<?php

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class BennovateRoutesTest extends TestCase
{
    use RefreshDatabase;
    public function test_bennovate_microsite_routes_return_200(): void
    {
        $routes = [
            '/events/Bennovate',
            '/events/Bennovate/about',
            '/events/Bennovate/programme',
            '/events/Bennovate/agenda',
            '/events/Bennovate/programme/session/s5-arrival-registration',
            '/events/Bennovate/leadership',
            '/events/Bennovate/partners',
            '/events/Bennovate/attend',
            '/events/Bennovate/legacy',
        ];

        foreach ($routes as $uri) {
            $response = $this->get($uri);
            $response->assertStatus(200);
        }

        $this->get('/events/Bennovate/domains')->assertRedirect('/events/Bennovate#tracks');
        $this->get('/events/Bennovate/participate')->assertRedirect('/events/Bennovate/attend');
    }

    public function test_legacy_bennovate_redirects_still_work(): void
    {
        foreach (['/events/bennovate', '/events/Benovate', '/events/benovate'] as $uri) {
            $response = $this->get($uri);
            $response->assertRedirect('/events/Bennovate');
        }
    }

    public function test_parent_cie_pages_remain_unaffected(): void
    {
        foreach (['/', '/sie', '/bhf/governance', '/events', '/bhf/partners'] as $uri) {
            $response = $this->get($uri);
            $response->assertStatus(200);
        }
    }
}
