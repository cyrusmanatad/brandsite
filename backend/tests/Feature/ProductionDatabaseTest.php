<?php

namespace Tests\Feature;

use Illuminate\Database\QueryException;
use Illuminate\Support\Facades\DB;
use Tests\TestCase;

class ProductionDatabaseTest extends TestCase
{
    public function test_production_verification_rejects_non_postgresql_connections(): void
    {
        config(['database.default' => 'sqlite']);

        $this->artisan('production:verify-database')->assertFailed();
    }

    public function test_production_verification_rejects_the_public_schema(): void
    {
        config(['database.default' => 'pgsql', 'database.connections.pgsql.search_path' => 'public']);

        $this->artisan('production:verify-database')->assertFailed();
    }

    public function test_postgresql_migrations_leave_existing_public_tables_untouched(): void
    {
        if (config('database.default') !== 'pgsql') {
            $this->markTestSkipped('Run in the dedicated PostgreSQL CI database.');
        }

        $this->artisan('production:verify-database')->assertSuccessful();
        $this->assertSame('brandsite', DB::selectOne('SELECT current_schema() AS name')->name);
        $this->assertSame('brandsite', DB::selectOne("SELECT table_schema FROM information_schema.tables WHERE table_name = 'inquiries' AND table_schema = 'brandsite'")->table_schema);
        $this->expectException(QueryException::class);
        DB::select('SELECT * FROM public.inquiries');
    }
}
