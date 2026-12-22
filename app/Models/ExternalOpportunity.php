<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

#[Fillable([
    'name',
    'eligibility',
    'deadline',
    'description',
    'amount',
    'link',
    'category'
])]
class ExternalOpportunity extends Model
{
    use HasFactory;
}
