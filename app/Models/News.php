<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

#[Fillable([
    'title',
    'content',
    'image',
    'category',
    'date',
    'author'
])]
class News extends Model
{
    use HasFactory;

    protected $table = 'news';
}
