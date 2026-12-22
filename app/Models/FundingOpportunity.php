<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

#[Fillable([
    'name',
    'eligibility',
    'deadline',
    'amount',
    'link',
    'category'
])]
class FundingOpportunity extends Model
{
    use HasFactory;
}
