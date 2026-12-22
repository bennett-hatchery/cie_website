<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class JobOpening extends Model
{
    use HasFactory;

    protected $fillable = [
        'title',
        'type', // 'internal' or 'external'
        'company',
        'logo',
        'location',
        'duration',
        'stipend',
        'deadline',
        'apply_link',
        'description',
    ];
}
