<?php

namespace Tests\Feature;

use App\Models\Inquiry;
use Illuminate\Foundation\Testing\LazilyRefreshDatabase;
use PHPUnit\Framework\Attributes\DataProvider;
use Tests\TestCase;

class InquiryRetentionTest extends TestCase
{
    use LazilyRefreshDatabase;

    /** @return array<string, array{string, string, string}> */
    public static function cutoffs(): array
    {
        return [
            'exact boundary' => ['2026-12-22', '2026-09-22 00:00:00', '2026-09-22 00:00:01'],
            'short February' => ['2026-02-28', '2025-11-28 00:00:00', '2025-11-30 23:59:59'],
            'after February' => ['2026-03-01', '2025-11-30 23:59:59', '2025-12-01 00:00:01'],
            'leap day' => ['2024-05-29', '2024-02-29 00:00:00', '2024-02-29 00:00:01'],
            'no February 30' => ['2026-05-30', '2026-02-28 23:59:59', '2026-03-01 00:00:00'],
        ];
    }

    #[DataProvider('cutoffs')]
    public function test_pruning_uses_three_calendar_months_from_submission(string $today, string $expired, string $recent): void
    {
        $this->travelTo($today.' 00:00:00');
        $old = Inquiry::factory()->create(['created_at' => $expired, 'updated_at' => now()]);
        $keep = Inquiry::factory()->create(['created_at' => $recent]);

        $this->artisan('model:prune', ['--model' => [Inquiry::class], '--no-interaction' => true])->assertSuccessful();

        $this->assertModelMissing($old);
        $this->assertModelExists($keep);
    }

    public function test_preview_preserves_records_and_repeated_cleanup_is_safe(): void
    {
        $this->travelTo('2026-12-22 00:00:00');
        $old = Inquiry::factory()->create(['created_at' => '2025-01-01']);
        $keep = Inquiry::factory()->create();
        $options = ['--model' => [Inquiry::class], '--no-interaction' => true];

        $this->artisan('model:prune', $options + ['--pretend' => true])->assertSuccessful();
        $this->assertModelExists($old);
        $this->artisan('model:prune', $options)->assertSuccessful();
        $this->artisan('model:prune', $options)->assertSuccessful();

        $this->assertModelMissing($old);
        $this->assertModelExists($keep);
    }
}
