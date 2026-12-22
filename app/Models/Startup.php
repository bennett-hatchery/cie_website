<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

#[Fillable([
    'name',
    'logo',
    'description',
    'founders',
    'sector',
    'stage',
    'funding_stage',
    'website',
    'linkedin',
    'twitter',
    'email'
])]
class Startup extends Model
{
    use HasFactory;
}
