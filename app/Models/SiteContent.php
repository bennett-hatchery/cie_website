<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class SiteContent extends Model
{
    use HasFactory;

    protected $fillable = [
        'page',
        'section',
        'key',
        'label',
        'type',
        'value',
        'group',
    ];

    /**
     * Helper to retrieve value by key with a fallback.
     */
    public static function getContent(string $key, ?string $default = null): ?string
    {
        $item = static::where('key', $key)->first();
        return $item ? $item->value : $default;
    }

    /**
     * Helper to set content key value.
     */
    public static function setContent(string $key, ?string $value, string $label = '', string $page = 'global', string $section = 'general', string $type = 'text', string $group = 'General'): self
    {
        return static::updateOrCreate(
            ['key' => $key],
            [
                'value' => $value,
                'label' => $label ?: $key,
                'page' => $page,
                'section' => $section,
                'type' => $type,
                'group' => $group,
            ]
        );
    }
}
