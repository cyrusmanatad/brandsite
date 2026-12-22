<?php

namespace App\Models;

use Database\Factories\InquiryFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\MassPrunable;
use Illuminate\Database\Eloquent\Model;

#[Fillable(['name', 'email', 'business_name', 'phone', 'service', 'budget', 'timeline', 'message', 'consented_at'])]
class Inquiry extends Model
{
    /** @use HasFactory<InquiryFactory> */
    use HasFactory;

    use MassPrunable;

    /** @return Builder<static> */
    public function prunable(): Builder
    {
        $now = now();
        $cutoff = $now->copy()->subMonthsNoOverflow(3);

        // By May 30, even the last minute of February has aged three months.
        if ($cutoff->day < $now->day) {
            $cutoff->endOfDay();
        }

        return static::query()->where('created_at', '<=', $cutoff);
    }

    /** @return array<string, string> */
    protected function casts(): array
    {
        return ['consented_at' => 'datetime'];
    }
}
