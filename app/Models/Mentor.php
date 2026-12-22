<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Mentor extends Model
{
    use HasFactory;

    protected $fillable = [
        'name',
        'role',
        'organization',
        'category',
        'bio',
        'expertise',
        'image',
        'email',
        'linkedin',
        'order',
    ];

    protected $casts = [
        'expertise' => 'array',
    ];
}
